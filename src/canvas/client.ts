import { version } from '../../package.json'
import { MISSING_CREDENTIALS_TOOL_CALL_ERROR } from '../auth/credential-gate'
import { normalizeCanvasIds } from './normalize-ids'
import { appendCanvasQuery, type CanvasQueryParams } from './query'
import { stringIdsAcceptHeader } from './string-ids'
import type { CanvasClientConfig, CanvasErrorResponse } from './types'

export class CanvasApiError extends Error {
  status: number
  endpoint: string

  constructor(message: string, status: number, endpoint: string) {
    super(message)
    this.name = 'CanvasApiError'
    this.status = status
    this.endpoint = endpoint
  }
}

const DEFAULT_MAX_PAGINATION_PAGES = 1000
const USER_AGENT = `canvas-lms-mcp/${version}`

/**
 * Canvas returns `errors` as an array of `{message}` objects for most
 * endpoints, but field-keyed validation errors (New Quizzes 422s, e.g.
 * `{errors: {scoring_algorithm: ["..."]}}`) arrive as an object keyed by
 * field name instead. Normalize the latter into one deterministic string
 * rather than falling through to the useless `body.message` summary.
 */
function formatCanvasErrorMessage(body: CanvasErrorResponse, status: number): string {
  const fieldMessage = formatFieldKeyedErrors(body.errors)
  if (fieldMessage) {
    return body.message ? `${body.message}: ${fieldMessage}` : fieldMessage
  }
  if (Array.isArray(body.errors) && body.errors[0]?.message) {
    return body.errors[0].message
  }
  return body.message ?? `Canvas API error: ${status}`
}

function formatFieldKeyedErrors(errors: CanvasErrorResponse['errors']): string | undefined {
  if (typeof errors !== 'object' || errors === null || Array.isArray(errors)) return undefined

  const parts: string[] = []
  for (const [field, messages] of Object.entries(errors)) {
    if (!Array.isArray(messages) || messages.length === 0) continue
    const text = messages
      .map((m) => (typeof m === 'string' ? m : (m?.message ?? String(m))))
      .filter((m) => m.length > 0)
      .join(', ')
    if (text) parts.push(`${field}: ${text}`)
  }
  return parts.length > 0 ? parts.join('; ') : undefined
}

export interface CanvasRequestOptions extends RequestInit {
  /**
   * Query params to append to the endpoint URL. Arrays produce repeated
   * `key[]=v1&key[]=v2` entries (the convention Canvas uses for `include[]`).
   * Preserves any query string already present on the endpoint.
   */
  query?: CanvasQueryParams
}

export class CanvasHttpClient {
  private token: string
  private _baseUrl: string
  private maxPaginationPages: number

  constructor(config: CanvasClientConfig) {
    this.token = config.token
    // Every endpoint carries its own `/api/...` prefix, so a base URL saved with
    // `/api/v1` (the init wizard wrote that until gh-511) can never work. Drop it.
    this._baseUrl = config.baseUrl.replace(/(?:\/api\/v\d+)?\/*$/i, '')
    this.maxPaginationPages = config.maxPaginationPages ?? DEFAULT_MAX_PAGINATION_PAGES
  }

  get baseUrl(): string {
    return this._baseUrl
  }

  /**
   * Makes a single authenticated request to the Canvas API.
   * Returns `undefined` (typed as `T`) when Canvas responds with 204 No Content,
   * which is the expected response for DELETE operations.
   */
  async request<T>(endpoint: string, options: CanvasRequestOptions = {}): Promise<T> {
    const { query, ...init } = options
    let url = endpoint.startsWith('http') ? endpoint : `${this._baseUrl}${endpoint}`
    if (query) {
      const parsed = new URL(url)
      appendCanvasQuery(parsed.searchParams, query)
      url = parsed.toString()
    }

    const method = (init.method ?? 'GET').toUpperCase()
    if (init.body != null && (method === 'GET' || method === 'HEAD')) {
      throw new Error(
        `GET requests must not include a body (Canvas CloudFront CDN rejects them with 403): ${endpoint}`,
      )
    }

    const headers: Record<string, string> = this.canvasHeaders(url)
    if (init.body) {
      headers['Content-Type'] = 'application/json'
    }

    const response = await fetch(url, {
      ...init,
      headers: {
        ...headers,
        ...init.headers,
      },
    })

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as CanvasErrorResponse
      throw new CanvasApiError(
        formatCanvasErrorMessage(body, response.status),
        response.status,
        endpoint,
      )
    }

    if (response.status === 204) {
      return undefined as T
    }

    return normalizeCanvasIds((await response.json()) as T)
  }

  async paginate<T>(
    endpoint: string,
    params?: CanvasQueryParams,
    options?: { maxItems?: number },
  ): Promise<T[]> {
    const maxItems = options?.maxItems
    const url = new URL(`${this._baseUrl}${endpoint}`)
    if (!url.searchParams.has('per_page')) {
      url.searchParams.set('per_page', '100')
    }
    appendCanvasQuery(url.searchParams, params)

    const results: T[] = []
    let nextUrl: string | null = url.toString()
    let pages = 0
    let stoppedAtMaxItems = false

    while (nextUrl && pages < this.maxPaginationPages) {
      // Inside the loop, keyed on `nextUrl`: a followed `Link` rel="next" URL
      // must get the same header block, and is judged on its own pathname.
      const response = await fetch(nextUrl, { headers: this.canvasHeaders(nextUrl) })

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as CanvasErrorResponse
        throw new CanvasApiError(
          formatCanvasErrorMessage(body, response.status),
          response.status,
          endpoint,
        )
      }

      const data = normalizeCanvasIds((await response.json()) as T[])
      results.push(...data)
      pages++

      if (maxItems !== undefined && results.length >= maxItems) {
        stoppedAtMaxItems = true
        break
      }

      nextUrl = this.parseNextLink(response.headers.get('Link'))
    }

    // A deliberate maxItems stop leaves `nextUrl` non-null on purpose — that
    // is not the page-cap truncation assertNotTruncated exists to catch.
    if (!stoppedAtMaxItems) {
      this.assertNotTruncated(nextUrl, endpoint)
    }
    return stoppedAtMaxItems ? results.slice(0, maxItems) : results
  }

  async paginateEnvelope<T>(
    endpoint: string,
    envelopeKey: string,
    params?: CanvasQueryParams,
  ): Promise<T[]> {
    const url = new URL(`${this._baseUrl}${endpoint}`)
    if (!url.searchParams.has('per_page')) {
      url.searchParams.set('per_page', '100')
    }
    appendCanvasQuery(url.searchParams, params)

    const results: T[] = []
    let nextUrl: string | null = url.toString()
    let pages = 0

    while (nextUrl && pages < this.maxPaginationPages) {
      // Inside the loop, keyed on `nextUrl`: a followed `Link` rel="next" URL
      // must get the same header block, and is judged on its own pathname.
      const response = await fetch(nextUrl, { headers: this.canvasHeaders(nextUrl) })

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as CanvasErrorResponse
        throw new CanvasApiError(
          formatCanvasErrorMessage(body, response.status),
          response.status,
          endpoint,
        )
      }

      // Normalized before the envelope is opened, not after: the `answer`
      // exception in `normalize-ids.ts` is scoped to the envelope key it
      // arrives under, so the walk has to see the whole body (§4.3).
      const body = normalizeCanvasIds((await response.json()) as Record<string, T[]>)
      const data = body[envelopeKey] ?? []
      results.push(...data)
      pages++

      nextUrl = this.parseNextLink(response.headers.get('Link'))
    }

    this.assertNotTruncated(nextUrl, endpoint)
    return results
  }

  /**
   * The header block every Canvas request shares. Defining it in one place is
   * what makes "the string-ID Accept header is on all three response paths"
   * (BRU-2730 §5) structural rather than three coincidences.
   *
   * Takes the fully-resolved URL because the negotiation decision is per URL:
   * `/api/quiz/v1` is excluded by pathname prefix.
   */
  private canvasHeaders(url: string): Record<string, string> {
    // Credentialless servers never reach the network (GH #442, BRU-3043).
    // The tool layer gates earlier and more legibly; this is the property
    // underneath that convention. Every authenticated Canvas request builds
    // its header block here, and all three call sites evaluate this call
    // *before* invoking `fetch`, so there is no way for a caller the tool
    // wrapper does not cover — a resource read, or an embedder using the
    // standalone client as a library — to issue a tokenless request.
    if (this.token === '') {
      throw new Error(MISSING_CREDENTIALS_TOOL_CALL_ERROR)
    }
    return {
      Authorization: `Bearer ${this.token}`,
      'User-Agent': USER_AGENT,
      ...stringIdsAcceptHeader(url),
    }
  }

  /**
   * The pagination loops exit with a non-null `nextUrl` only when the page cap
   * was reached while Canvas still advertised another page. Surface that as an
   * error rather than returning a partial list that looks complete.
   */
  private assertNotTruncated(nextUrl: string | null, endpoint: string): void {
    if (!nextUrl) return
    throw new Error(
      `Results are incomplete: ${endpoint} has more pages beyond the configured limit of ${this.maxPaginationPages} pages, so the list was truncated. Narrow the query with filters or raise maxPaginationPages.`,
    )
  }

  private parseNextLink(linkHeader: string | null): string | null {
    if (!linkHeader) return null
    const match = linkHeader.match(/<([^>]+)>;\s*rel="next"/)
    return match?.[1] ?? null
  }
}

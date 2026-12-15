import { z } from 'zod'
import type { CanvasClient } from '../canvas'
import type { ToolDefinition } from './types'
import { type CanvasId, canvasIdInput } from '../canvas/id'

// Canvas's selective-data endpoint returns property strings like
// "copy[all_assignments]" (whole type) or "copy[assignments][id_i1a2b3]"
// (a single item) — see get_migration_selective_data. Only this fixed
// bracket-key shape is accepted; anything else is rejected before it can
// reach JSON.stringify as an object key.
// The first key is a Canvas content type. A nested key is `id_<migration id>`,
// and for an uploaded package that id comes from the package itself, where "-"
// and "." are legal — so a nested key may hold anything but a bracket.
const COPY_PROPERTY_PATTERN = /^copy(\[[A-Za-z0-9_]+\](?:\[[^[\]]+\])*)$/
const UNSAFE_COPY_SEGMENTS = new Set(['__proto__', 'constructor', 'prototype'])
const MAX_COPY_SEGMENTS = 2

function parseCopySegments(property: string): string[] {
  const match = COPY_PROPERTY_PATTERN.exec(property)
  if (!match) {
    throw new Error(
      `Invalid copy selection "${property}" — expected a property string from get_migration_selective_data, such as "copy[all_assignments]" or "copy[assignments][id_i1a2b3]".`,
    )
  }
  const segments = [...match[1]!.matchAll(/\[([^[\]]+)\]/g)].map((m) => m[1]!)
  if (segments.length > MAX_COPY_SEGMENTS) {
    throw new Error(`Invalid copy selection "${property}" — nesting is too deep.`)
  }
  for (const segment of segments) {
    if (UNSAFE_COPY_SEGMENTS.has(segment)) {
      throw new Error(`Invalid copy selection "${property}" — "${segment}" is not an allowed key.`)
    }
  }
  return segments
}

/**
 * Builds the nested `copy` hash Canvas expects from the flat property
 * strings a caller passes back. Rejects a property that collides with
 * one already placed at the same path — e.g. selecting a whole type and
 * also a single item nested under the same key.
 */
function buildCopySelection(properties: string[]): Record<string, unknown> {
  const root: Record<string, unknown> = {}
  for (const property of properties) {
    const segments = parseCopySegments(property)
    let node = root
    for (const [i, segment] of segments.entries()) {
      const isLast = i === segments.length - 1
      const existing = node[segment]
      if (isLast) {
        if (existing !== undefined && typeof existing === 'object') {
          throw new Error(
            `Conflicting copy selections: "${property}" collides with a more specific selection already given for "${segment}".`,
          )
        }
        node[segment] = '1'
      } else {
        if (existing !== undefined && typeof existing !== 'object') {
          throw new Error(
            `Conflicting copy selections: "${property}" collides with a whole-type selection already given for "${segment}".`,
          )
        }
        if (existing === undefined) {
          node[segment] = {}
        }
        node = node[segment] as Record<string, unknown>
      }
    }
  }
  return root
}

export function contentMigrationsTools(canvas: CanvasClient): ToolDefinition[] {
  return [
    {
      name: 'list_content_migrations',
      title: 'List Content Migrations',
      description: 'List all content migrations for a course (most recent first).',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) => canvas.contentMigrations.list(params.course_id as CanvasId),
    },
    {
      name: 'get_content_migration',
      title: 'Get Content Migration',
      description:
        'Get the status of a single content migration. When workflow_state is "running", poll progress_url for live updates. When "completed", the migration is done.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
        migration_id: canvasIdInput().describe('The content migration ID'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.get(params.course_id as CanvasId, params.migration_id as CanvasId),
    },
    {
      name: 'list_content_migration_types',
      title: 'List Content Migration Types',
      description:
        'List available migration types (migrators) for a course. Returns migrator type keys such as course_copy_importer, common_cartridge_importer, zip_file_importer, qti_converter, moodle_converter.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.listMigrators(params.course_id as CanvasId),
    },
    {
      name: 'get_migration_selective_data',
      title: 'Get Migration Selective Data',
      description:
        'Get the selective import tree for a migration — the list of content items available to selectively import. Only meaningful for migrations in the "waiting_for_select" state.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
        migration_id: canvasIdInput().describe('The content migration ID'),
        type: z
          .string()
          .optional()
          .describe(
            'Filter to a specific content type (e.g. "course_settings", "syllabus_body", "context_modules", "assignments")',
          ),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.getSelectiveData(
          params.course_id as CanvasId,
          params.migration_id as CanvasId,
          params.type as string | undefined,
        ),
    },
    {
      name: 'get_migration_asset_id_mapping',
      title: 'Get Migration Asset ID Mapping',
      description:
        'Get the old-to-new asset ID mapping for a completed migration. Useful for resolving references to content that existed in the source course.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
        migration_id: canvasIdInput().describe('The content migration ID'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.getAssetIdMapping(
          params.course_id as CanvasId,
          params.migration_id as CanvasId,
        ),
    },
    {
      name: 'list_migration_issues',
      title: 'List Migration Issues',
      description:
        'List issues encountered during a content migration. Each issue has a type (todo, warning, or error) and a description.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
        migration_id: canvasIdInput().describe('The content migration ID'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.listMigrationIssues(
          params.course_id as CanvasId,
          params.migration_id as CanvasId,
        ),
    },
    {
      name: 'create_content_migration',
      title: 'Create Content Migration',
      description:
        'Start a content migration (course copy, Common Cartridge import, zip import, QTI conversion, or Moodle conversion). Migrations are asynchronous — this tool returns immediately with a migration ID and progress_url. Poll get_content_migration or progress_url to track completion.',
      inputSchema: {
        course_id: canvasIdInput().describe('The destination Canvas course ID'),
        migration_type: z
          .enum([
            'course_copy_importer',
            'common_cartridge_importer',
            'zip_file_importer',
            'qti_converter',
            'moodle_converter',
          ])
          .describe('The type of migration to run'),
        settings: z
          .record(z.string(), z.unknown())
          .optional()
          .describe(
            'Migration-type-specific settings. For course_copy_importer, pass { source_course_id: <id> }.',
          ),
        date_shift_options: z
          .record(z.string(), z.unknown())
          .optional()
          .describe(
            'Options for shifting dates during the migration (e.g. { shift_dates: true, old_start_date: "...", new_start_date: "..." }).',
          ),
        selective_import: z
          .boolean()
          .optional()
          .describe(
            'If true, migration enters "waiting_for_select" state so you can choose which content to import via get_migration_selective_data.',
          ),
      },
      annotations: { destructiveHint: true, openWorldHint: true },
      handler: async (params) =>
        canvas.contentMigrations.create(params.course_id as CanvasId, {
          migration_type: params.migration_type as string,
          settings: params.settings as Record<string, unknown> | undefined,
          date_shift_options: params.date_shift_options as Record<string, unknown> | undefined,
          selective_import: params.selective_import as boolean | undefined,
        }),
    },
    {
      name: 'update_content_migration',
      title: 'Update Content Migration',
      description:
        'Send the selective-import choice for a migration stuck in "waiting_for_select" so it can continue. Pass the property strings exactly as returned by get_migration_selective_data — a whole-type string like "copy[all_assignments]" to import every item of that type, or an individual-item string like "copy[assignments][id_i1a2b3]" to import just that one. Only the copy selection can be set here; migration_type and other create-time settings cannot be changed. Returns the migration object with its new workflow_state and progress_url. Requires instructor/TA permission to manage content migrations in the course.',
      inputSchema: {
        course_id: canvasIdInput().describe('The Canvas course ID'),
        migration_id: canvasIdInput().describe('The content migration ID'),
        copy: z
          .array(z.string().min(1))
          .min(1)
          .describe(
            'Property strings selecting what to import, exactly as returned by get_migration_selective_data (e.g. "copy[all_assignments]" or "copy[assignments][id_i1a2b3]").',
          ),
      },
      annotations: { destructiveHint: true, openWorldHint: true },
      handler: async (params) => {
        const copy = buildCopySelection(params.copy as string[])
        return canvas.contentMigrations.update(
          params.course_id as CanvasId,
          params.migration_id as CanvasId,
          { copy },
        )
      },
    },
  ]
}

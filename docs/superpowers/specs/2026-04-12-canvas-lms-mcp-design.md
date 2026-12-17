# Canvas LMS MCP Server — Design Spec

**Date**: 2026-04-12
**Repo**: `bruchris/canvas-lms-mcp`
**License**: MIT
**npm package**: `canvas-lms-mcp`

## Purpose

An open-source MCP (Model Context Protocol) server that exposes the Canvas LMS REST API as MCP tools, resources, and prompts. Designed to be used with Claude, ChatGPT, Cursor, VS Code, and any MCP-compatible AI agent — and also importable as an npm library into applications like the Fjordbyte Canvas Integration.

Read-heavy with selective writes: broad read access across all Canvas entities, write operations limited to grading, commenting, quiz scoring, discussion posting, and messaging.

## Architecture

### Approach: Modular Tool Registry

Three distinct layers with clear separation of concerns:

1. **Canvas API client** (`src/canvas/`) — standalone TypeScript HTTP client, zero MCP dependency, independently testable, reusable as a library
2. **MCP tool definitions** (`src/tools/`) — one file per domain, each exports tool definitions with Zod schemas and handlers
3. **Transport entry points** (`src/stdio.ts`, `src/http.ts`) — thin wrappers that create the server and attach a transport

A `createCanvasMCPServer(config)` factory in `src/server.ts` wires tools + resources together. Transport entry points and library consumers both call this factory.

### Directory Structure

```
canvas-lms-mcp/
├── src/
│   ├── canvas/                    # Standalone Canvas API client — a representative sample of modules, not every one; see src/canvas/index.ts for the full facade
│   │   ├── client.ts              # HTTP client, pagination, error handling
│   │   ├── types.ts               # Canvas API types
│   │   ├── courses.ts             # Course module
│   │   └── index.ts               # CanvasClient facade
│   ├── tools/                     # MCP tool definitions, one file per domain — a representative sample, not every domain; see src/tools/index.ts for the registry
│   │   ├── types.ts               # ToolDefinition type
│   │   ├── courses.ts
│   │   ├── output/                # Structured output contracts (objectOutput/listOutput/ackOutput)
│   │   └── index.ts               # Tool registry (registers all tools)
│   ├── resources/                 # MCP resources (URI-addressable content) — a representative sample, not every resource
│   │   ├── syllabus.ts
│   │   └── index.ts
│   ├── prompts/                   # Agent Skills advertised to clients as MCP prompts
│   ├── ui/                        # MCP Apps UI resources — HTML widgets and their sanitizers
│   ├── provenance/                # Untrusted-content fencing applied to tool output
│   ├── pseudonym/                 # FERPA pseudonymization — Pseudonymizer, alias store, coverage gate
│   ├── discovery/                 # Generated manifests; getPrimaryAudience(), the tool-audience oracle
│   ├── auth/                      # Auth profile resolution (profile.ts) + `doctor` diagnostics (auth/doctor.ts)
│   │   └── oauth/                 # oauth_brokered: OAuth 2.1 authorization + resource server, grant/token store, Canvas Developer Key client
│   ├── init/                      # `init` wizard internals: client discovery, config writers, JSON/TOML merges
│   ├── server.ts                  # MCP server factory
│   ├── mcp-apps.ts                # MCP Apps wiring: UI resources bound to tool results
│   ├── schema-dialect.ts          # JSON Schema draft-07 / 2020-12 compatibility shim
│   ├── env.ts                     # Environment-variable reading
│   ├── cli.ts                     # CLI argument parsing
│   ├── stdio.ts                   # Entry: stdio transport (bin default)
│   ├── http.ts                    # Entry: HTTP transport (bin `serve`)
│   ├── init.ts                    # Entry: `init` wizard (bin `init`)
│   └── doctor.ts                  # Entry: `doctor` / `auth status` (bin `doctor`)
├── tests/
│   ├── canvas/                    # Canvas client unit tests
│   └── tools/                     # MCP tool handler tests
├── .claude/
│   ├── CLAUDE.md
│   ├── settings.json
│   └── agents/
│       ├── team-lead.md
│       ├── architect.md
│       ├── fullstack-dev.md
│       ├── qa-engineer.md
│       └── devops-engineer.md
├── .claude-plugin/
│   ├── plugin.json                # Claude Code plugin manifest (MCP server + skills/)
│   └── marketplace.json           # Single-plugin marketplace for /plugin marketplace add
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Lint, typecheck, test, build
│       ├── release-please.yml     # Releases: release-please, npm publish, .mcpb bundle, MCP Registry
│       └── audit.yml              # Scheduled dependency + advisory audit
├── docs/
│   ├── student-guide.md           # Getting started for students
│   ├── educator-guide.md          # Getting started for educators
│   └── integration-guide.md       # Integration patterns for applications
├── skills/                        # Shipped Agent Skills, one directory per skill
├── .mcp.json
├── AGENTS.md                      # AI agent guide for the repo
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── eslint.config.mjs
├── .prettierrc
├── LICENSE
├── CHANGELOG.md
└── README.md
```

The block above is a present-tense claim about the repo, and CI gates it in both
directions (`tests/docs/oauth-profile-doc-consistency.test.ts`): no row may name a
path that does not exist, and every top-level entry under `src/` must appear as a
row. Add a top-level module to the block in the same change that adds it to `src/`.
Do not annotate a row that has gone stale — an annotated row still parses as a tree
row, so the only corrections available here are adding and removing rows. Do not
write a count into the rows or the surrounding prose; state the rule and point at
the oracle, as the skill count does under [Agent Skills](#agent-skills).

The rows nested under `src/tools/`, `src/canvas/`, and `src/resources/` are a
representative sample of each domain, not an exhaustive listing — the same shape
already used above for `src/auth/oauth/` and the newer top-level directories
(`prompts/`, `ui/`, `provenance/`, `pseudonym/`, `discovery/`, `init/`). Adding or
removing a domain file under `src/tools/` or `src/canvas/` does not touch this
block (BRU-2822; the depth-2 enumerations were judged an architectural map, not a
file inventory, in BRU-2820). A row at this depth still names a real path — the
spec -> repo direction above still fails if one does not exist — but nothing here
asserts the reverse (repo -> spec) for anything deeper than the top level of `src/`.

## Transport & Deployment Modes

### Mode 1: stdio (CLI)

For Claude Desktop, Cursor, VS Code, and other local MCP clients.

```bash
npx canvas-lms-mcp --token $CANVAS_API_TOKEN --base-url https://institution.instructure.com
```

- Entry point: `src/stdio.ts`
- Uses `StdioServerTransport` from `@modelcontextprotocol/sdk`
- Token and base URL via CLI args or env vars (`CANVAS_API_TOKEN`, `CANVAS_BASE_URL`)

Claude Desktop config example:

```json
{
  "mcpServers": {
    "canvas-lms": {
      "command": "npx",
      "args": ["canvas-lms-mcp"],
      "env": {
        "CANVAS_API_TOKEN": "your-token",
        "CANVAS_BASE_URL": "https://institution.instructure.com"
      }
    }
  }
}
```

### Mode 2: HTTP (remote server)

For ChatGPT custom GPTs, shared team instances, and future hosted service.

```bash
canvas-lms-mcp serve --port 3001
```

- Entry point: `src/http.ts`
- Uses `StreamableHTTPServerTransport` from `@modelcontextprotocol/sdk`
- Two auth profiles are available on this transport — `remote_static_token` (default) and `oauth_brokered`; see [Authentication](#authentication) for the full table
- Under `remote_static_token`, the Canvas token arrives per request in the `X-Canvas-Token` header. The base URL is **not** a request header: it is server-configured via `--base-url` / `CANVAS_BASE_URL`
- Under `oauth_brokered`, the client authenticates with an MCP OAuth 2.1 bearer token and this server brokers the Canvas credential behind it
- Token storage differs by profile — see [Token storage](#token-storage)
- CORS configuration for allowed origins

### Mode 3: Library import (npm)

For applications that integrate Canvas LMS (LTI apps, grading platforms, AI teaching tools, etc.).

```typescript
import { createCanvasMCPServer } from 'canvas-lms-mcp'

const server = createCanvasMCPServer({
  token: userToken,       // from OAuth/LTI/personal token
  baseUrl: canvasBaseUrl, // user's Canvas instance
})
```

- Entry point: `src/server.ts` exports the factory
- Consumable via `@ai-sdk/mcp` or any MCP client library
- Runs in-process, no separate service needed
- Token comes from the host app's existing auth flow (OAuth, LTI, personal token)

### Mode 4: Hosted service (future — v2.0)

For non-technical users (students, educators) who cannot self-host.

- A publicly hosted instance where users just add a URL and their Canvas credentials
- Same HTTP transport as Mode 2, but managed and maintained
- Per-request auth via headers under `remote_static_token` (tokens never stored), or brokered MCP OAuth under `oauth_brokered` (see [Authentication](#authentication))
- Not in scope for v1.0 but the HTTP transport architecture supports it without changes
- Hosting domain TBD (e.g., `mcp.canvas-lms.dev` or similar)

### npm package exports

```json
{
  "exports": {
    ".": "./dist/server.js",
    "./stdio": "./dist/stdio.js",
    "./http": "./dist/http.js",
    "./canvas": "./dist/canvas/index.js"
  },
  "bin": {
    "canvas-lms-mcp": "./dist/cli.js"
  }
}
```

The `./canvas` export exposes the standalone Canvas client for direct library usage without MCP protocol overhead (see Integration Patterns section).

## Canvas API Client

### HTTP Client (`src/canvas/client.ts`)

- Bearer token auth via `Authorization` header
- Custom User-Agent: `canvas-lms-mcp/1.0`
- Automatic Link-header pagination following `rel="next"`
- Max pagination safety limit: 1000 pages (configurable via `CANVAS_MAX_PAGINATION_PAGES`)
- Error parsing from Canvas error format: `{ errors: [{ message }] }` and `{ message }`
- HTTP status attached to errors for MCP layer to return clear messages
- Envelope pagination support for quiz endpoints (`{ quiz_submissions: [...] }`)

### Client Facade (`src/canvas/index.ts`)

```typescript
export class CanvasClient {
  courses: CoursesModule
  assignments: AssignmentsModule
  submissions: SubmissionsModule
  rubrics: RubricsModule
  quizzes: QuizzesModule
  files: FilesModule
  users: UsersModule
  groups: GroupsModule
  enrollments: EnrollmentsModule
  discussions: DiscussionsModule
  modules: ModulesModule
  pages: PagesModule
  calendar: CalendarModule
  conversations: ConversationsModule

  constructor(config: { token: string; baseUrl: string })
}
```

14 modules, each receiving the HTTP client instance. Pure `fetch` — no external HTTP dependencies.

### Types (`src/canvas/types.ts`)

Built fresh referencing the Fjordbyte Canvas Integration's `src/types/canvas.ts` as the proven blueprint. Only fields each tool actually needs — no over-fetching type definitions. Shared pagination types and error types.

## MCP Tool Inventory

The tool set spans Canvas courses, assignments, submissions, gradebook history, rubrics, quizzes, New Quizzes (LTI), files, users, groups, enrollments, discussions, modules, pages, calendar, conversations, peer reviews, accounts, analytics, outcomes, student workflows, dashboard, health checks, attention/engagement signals, content exports, grading standards, quiz and assignment accommodations, course setup, grade explanation, grading policy, link auditing, and more. A conditional tool — `resolve_pseudonym` — is registered on the **stdio transport** when **both** `CANVAS_PSEUDONYMIZE_STUDENTS=true` and `CANVAS_PSEUDONYMIZE_REVERSE_LOOKUP=true` are set (see [FERPA Mode](#ferpa-mode) below).

> **Note:** The authoritative tool inventory is the generated manifest — run `pnpm generate:manifests` and check `manifest.json` or `tests/discovery/manifests.test.ts` for the always-current count. **Do not hand-maintain a number here.** The per-domain tables below are a point-in-time snapshot as of 2026-07-23; add new domains to this section when you add a new tool file, but let the manifest be the source of truth for counts.

### Tool Pattern

Each tool file exports a function that takes a `CanvasClient` and returns an array of `ToolDefinition`:

```typescript
export interface ToolDefinition {
  name: string
  description: string
  inputSchema: ZodSchema
  handler: (params: unknown) => Promise<unknown>
}

export function courseTools(canvas: CanvasClient): ToolDefinition[] {
  return [
    {
      name: 'list_courses',
      description: 'List all courses for the authenticated user.',
      inputSchema: z.object({
        enrollment_state: z.enum(['active', 'completed', 'all']).optional(),
      }),
      handler: async (params) => canvas.courses.list(params),
    },
  ]
}
```

### Tool Naming Convention

Plain verbs, no `canvas_` prefix: `list_`, `get_`, `grade_`, `comment_on_`, `post_`, `send_`, `score_`.

### Error Handling in Tools

All errors returned as structured MCP content, never thrown:

- 403 → `"You don't have permission to perform this action in this course"`
- 404 → `"Course/assignment/submission not found — check the ID"`
- 401 → `"Canvas token is invalid or expired"`
- Network → `"Failed to connect to Canvas — check your base URL"`

### Full Tool Inventory

#### Health (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `health_check` | read | Verify Canvas API connectivity and token validity |

#### Courses (6 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_courses` | read | User's courses with optional term/enrollment filtering |
| `get_course` | read | Single course details |
| `get_syllabus` | read | Course syllabus content |
| `list_sections` | read | Course sections, for section IDs used by overrides and enrollment scoping |
| `create_course` | write | Create a course in a Canvas account |
| `update_course` | write | Update an existing course |

#### Assignments (8 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_assignments` | read | Assignments for a course |
| `get_assignment` | read | Single assignment with rubric settings |
| `list_assignment_groups` | read | Grouped assignments with weights/rules |
| `create_assignment_group` | write | Create a gradebook category for assignments |
| `update_assignment_group` | write | Update a group's name, position, weight or drop rules |
| `create_assignment` | write | Create a new assignment |
| `update_assignment` | write | Update an existing assignment |
| `delete_assignment` | write | Delete an assignment |

#### Submissions (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_submissions` | read | Submissions for an assignment (with comments, history) |
| `get_submission` | read | Single submission detail |
| `grade_submission` | write | Post a grade to a submission |
| `comment_on_submission` | write | Post a comment, optionally with a file attachment (uses Canvas's comment file upload workflow — not general file uploads) |

#### Rubrics (7 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_rubrics` | read | All rubrics in a course |
| `get_rubric` | read | Full rubric with criteria/ratings |
| `get_rubric_assessment` | read | Existing assessment for a submission |
| `submit_rubric_assessment` | write | Grade via rubric criteria |
| `create_rubric` | write | Create a new rubric in a course with criteria and rating levels |
| `attach_rubric` | write | Attach an existing course rubric to an assignment (share one rubric across many assignments) |
| `delete_rubric` | write | Permanently delete a rubric and every assignment association on it |

#### Quizzes (9 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_quizzes` | read | List quizzes in a course |
| `get_quiz` | read | Quiz metadata |
| `list_quiz_submissions` | read | Submissions for a quiz |
| `list_quiz_questions` | read | Question definitions |
| `get_quiz_submission_answers` | read | Student's answered questions |
| `score_quiz_question` | write | Score an essay/open-ended question |
| `get_quiz_submission_events` | read | Chronological event log for a Classic Quiz submission (session_started, question_answered, page_blurred, etc.) |
| `delete_quiz` | write | Permanently delete a Classic quiz, its questions, and every student submission |
| `delete_quiz_question` | write | Permanently delete one question from a Classic quiz |

#### Quiz Question Responses (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `get_quiz_question_responses` | read | Review every student's answer to one or all questions in a Classic Quiz, pivoted by question — for grading essay/short-answer/file-upload questions across the class |

#### Files (7 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_files` | read | Files in a course |
| `list_folders` | read | Folder structure |
| `get_file` | read | File metadata + download URL |
| `download_file` | read | Download file content by ID (text returned as-is; binary as base64) |
| `upload_file` | write | Upload a file to a course folder |
| `delete_file` | write | Delete a file |
| `find_duplicate_files` | read | Find duplicate files in a course's Files area — copies with the same name and size, typically left behind by repeated course copies |

#### Users (5 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_students` | read | Students enrolled in a course |
| `get_user` | read | User profile details |
| `get_profile` | read | Authenticated user's own profile |
| `search_users` | read | Search users in an account |
| `list_course_users` | read | List users in a course, optionally filtered by enrollment type |

#### Groups (8 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_groups` | read | Course groups |
| `list_group_members` | read | Members of a group |
| `list_group_categories` | read | Group categories (group sets) in a course |
| `create_group_category` | write | Create an empty group category in a course |
| `create_group` | write | Create a group inside a group category (addressed by category ID, not course ID) |
| `delete_group` | write | Permanently delete a group and remove all of its members |
| `add_group_member` | write | Add a user to a group; returns the membership Canvas reports |
| `remove_group_member` | write | Remove a user from a group |

#### Enrollments (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_enrollments` | read | User's enrollments across courses |
| `list_course_enrollments` | read | Enrollments within a specific course with role and grade filters |
| `enroll_user` | write | Enroll a user in a course |
| `remove_enrollment` | write | Remove or conclude an enrollment |

#### Modules (11 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_modules` | read | Course modules |
| `get_module` | read | Single module details |
| `list_module_items` | read | Items within a module |
| `get_course_structure` | read | Full course structure: all modules with their items in a single tree |
| `view_course_structure` | read | Interactive MCP Apps tree view of modules and items (falls back to JSON on non-MCP-Apps hosts) |
| `create_module` | write | Create a module |
| `update_module` | write | Update an existing module |
| `delete_module` | write | Permanently delete a module and its item list; the linked content is not deleted |
| `create_module_item` | write | Add an item to a module |
| `update_module_item` | write | Edit a module item in place (rename, repoint an ExternalUrl, reposition, publish, move to another module) |
| `delete_module_item` | write | Remove an item from a module; the underlying content is not deleted |

#### Pages (5 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_pages` | read | Course pages |
| `get_page` | read | Page content |
| `create_page` | write | Create a wiki page |
| `update_page` | write | Update a wiki page |
| `delete_page` | write | Delete a wiki page |

#### Discussions (9 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_discussions` | read | Discussion topics in a course |
| `get_discussion` | read | Discussion topic with entries |
| `list_group_discussions` | read | Discussion topics in a group |
| `get_group_discussion` | read | Group discussion topic with entries |
| `list_announcements` | read | Course announcements |
| `post_discussion_entry` | write | Post to a discussion topic |
| `create_discussion` | write | Create a discussion topic |
| `update_discussion` | write | Update a discussion topic |
| `delete_discussion` | write | Delete a discussion topic |

#### Calendar (3 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_calendar_events` | read | Calendar events and due dates |
| `create_calendar_event` | write | Create a calendar event |
| `update_calendar_event` | write | Update a calendar event |

#### Conversations (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_conversations` | read | Inbox messages |
| `get_conversation` | read | Conversation message thread |
| `get_conversation_unread_count` | read | Count unread conversations |
| `send_conversation` | write | Send a message to students |

#### Peer Reviews (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_peer_reviews` | read | Peer reviews for an assignment |
| `get_submission_peer_reviews` | read | Peer reviews assigned to a submission |
| `create_peer_review` | write | Assign a peer review |
| `delete_peer_review` | write | Remove a peer review assignment |

#### Accounts (8 tools)

| Tool | Type | Description |
|------|------|-------------|
| `get_account` | read | Canvas account details |
| `list_accounts` | read | Accounts accessible to the authenticated user |
| `list_sub_accounts` | read | Sub-accounts under an account |
| `list_account_courses` | read | Courses in an account |
| `list_account_users` | read | Users in an account |
| `get_account_reports` | read | Available account report types |
| `list_account_notifications` | read | Active institution-wide announcements (maintenance windows, term deadlines, policy notices) |
| `view_account_notifications` | read | Interactive MCP Apps panel of institution-wide announcements (falls back to JSON on non-MCP-Apps hosts) |

#### Analytics (5 tools)

| Tool | Type | Description |
|------|------|-------------|
| `search_course_content` | read | Search Canvas course content |
| `get_course_analytics` | read | Course analytics activity |
| `get_student_analytics` | read | Student analytics in a course |
| `get_course_activity_stream` | read | Course activity stream |
| `get_assignment_analytics` | read | Score distribution analytics (min, max, median, quartiles), submission counts, and on-time/late/missing tardiness breakdown per assignment; scope to one assignment or all in a course |

#### Student (9 tools)

| Tool | Type | Description |
|------|------|-------------|
| `get_my_courses` | read | Authenticated student's courses |
| `get_my_grades` | read | Authenticated student's grades |
| `get_my_submissions` | read | Authenticated student's submissions |
| `get_my_upcoming_assignments` | read | Authenticated student's upcoming assignments |
| `get_my_submission_feedback` | read | Submissions that carry feedback comments from an instructor or peer reviewer |
| `get_my_activity_stream_summary` | read | Counts of unread and total items in the authenticated student's cross-course activity stream, grouped by item type |
| `get_my_activity_stream` | read | The authenticated student's cross-course activity stream itself, with bounded pagination, completeness metadata and a retention caveat |
| `list_my_planner_items` | read | The authenticated student's planner across every course and group — assignments, quizzes, planner notes, wiki pages, discussions, calendar events, peer reviews and sub-assignments — with bounded pagination and a resolved date window |
| `get_my_course_requirements` | read | The authenticated student's per-module requirement graph for one course — requirement states with the Canvas endpoint and field behind each verdict, bounded module fan-out, and a five-count summary rather than a single "things left to do" number |

#### Dashboard (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `get_dashboard_cards` | read | Current user's dashboard course cards |
| `get_todo_items` | read | Current user's Canvas todo items |
| `get_upcoming_events` | read | Current user's upcoming events |
| `get_missing_submissions` | read | Current user's missing submissions |

#### Gradebook History (4 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_gradebook_history_days` | read | Dates in a course gradebook history that contain grading activity |
| `get_gradebook_history_day` | read | Graders and assignment IDs that had activity on a specific date |
| `list_gradebook_history_submissions` | read | Versioned submission history for one grader and assignment on a date |
| `get_gradebook_history_feed` | read | Paginated gradebook history feed, optionally filtered by assignment or user |

#### Outcomes (12 tools)

| Tool | Type | Description |
|------|------|-------------|
| `get_root_outcome_group` | read | Root outcome group for an account or course context |
| `list_outcome_groups` | read | All outcome groups for an account or course context |
| `list_outcome_group_links` | read | All outcome links in an account or course context |
| `get_outcome_group` | read | Details for a specific outcome group |
| `list_outcome_group_outcomes` | read | Outcomes linked into a specific outcome group |
| `list_outcome_group_subgroups` | read | Subgroups of a specific outcome group |
| `get_outcome` | read | Single outcome definition |
| `get_outcome_alignments` | read | Alignments for an outcome in a course |
| `get_outcome_results` | read | Raw outcome results for a course |
| `get_outcome_rollups` | read | Outcome rollups (summary scores) for a course |
| `get_outcome_contributing_scores` | read | Scores contributing to an outcome rollup for a user |
| `get_outcome_mastery_distribution` | read | Distribution of mastery levels across students for an outcome |

#### New Quizzes — LTI (8 tools)

New Quizzes is the modern LTI-backed quiz engine in Canvas — distinct from Classic quizzes. See the detailed API spec at [2026-05-13-new-quizzes-tools.md](2026-05-13-new-quizzes-tools.md).

| Tool | Type | Description |
|------|------|-------------|
| `create_new_quiz` | write | Create a New Quiz (LTI) in a Canvas course |
| `update_new_quiz` | write | Update an existing New Quiz (LTI) |
| `delete_new_quiz` | write | Delete a New Quiz (LTI) from a Canvas course |
| `list_new_quiz_items` | read | List all items (questions) in a New Quiz |
| `get_new_quiz_item` | read | Get a single item (question) from a New Quiz by item ID |
| `create_new_quiz_item` | write | Create an item (question) in a New Quiz (supports choice, true-false, essay, matching, numeric) |
| `update_new_quiz_item` | write | Update an existing item (question) in a New Quiz |
| `delete_new_quiz_item` | write | Delete an item (question) from a New Quiz |

#### Attention (2 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_submission_comments_needing_attention` | read | Submissions where the latest comment is from the student and has not been addressed by grading or a reply — triage list, oldest-unaddressed first |
| `list_students_needing_attention` | read | Students flagged for inactivity, missing/late submissions, or low current score; includes the specific signals and thresholds that fired |

#### Content Exports (3 tools)

| Tool | Type | Description |
|------|------|-------------|
| `create_content_export` | write | Start a course content export (Common Cartridge / QTI / zip); returns immediately with export ID and initial state |
| `get_content_export` | read | Poll status of a content export; when complete, attachment.url holds a time-limited download link |
| `list_content_exports` | read | List all content exports for a course (most recent first) |

#### Grading Standards (3 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_grading_standards` | read | List grading standards available in a course or account context |
| `create_grading_standard` | write | Create a letter-to-percentage grading standard in a course or account context |
| `apply_grading_standard_to_course` | write | Apply an existing grading standard to a course gradebook (pass null to remove) |

#### Quiz Accommodations (2 tools)

| Tool | Type | Description |
|------|------|-------------|
| `set_student_quiz_accommodation` | write | Apply extra time and/or extra attempts to a student across all Classic Quizzes in a course |
| `list_student_quiz_accommodations` | read | Audit current quiz accommodations for a student across all Classic Quizzes in a course |

#### Assignment Overrides (3 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_assignment_overrides` | read | List all due-date / availability overrides for a specific assignment |
| `create_assignment_override` | write | Create a due-date / availability override targeting students, a section, or a group |
| `set_student_assignment_dates` | write | Fan a due-date / availability override for one student across all (or a subset of) assignments in a course |

#### New Quiz Accommodations (2 tools)

| Tool | Type | Description |
|------|------|-------------|
| `set_student_new_quiz_accommodation` | write | Apply a time and/or attempts accommodation for a student across all New Quizzes in a course or for specific assignments |
| `list_student_new_quiz_accommodations` | read | Read the current course-level New Quizzes accommodation (time multiplier and/or extra attempts) for a specific student |

#### Course Setup (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `check_course_setup` | read | Run a course-readiness report that surfaces common configuration problems — assignments missing due dates, unpublished items, unweighted groups, submissions open past due |

#### Grade Explanation (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `explain_grade` | read | Recompute and explain the weighted course grade for a student, including assignment-group weights, drop rules, per-group breakdowns, and final/current grade |

#### Grading Policy (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `explain_grading_policy` | read | Explain the grading automation rules configured for a Canvas course: missing-submission policy, late-submission penalty, and assignment-group weights |

#### Grade Projection (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `project_grade` | read | Project the minimum uniform score needed on remaining assignments to reach a target course grade (percentage or letter), accounting for group weights, drop rules, and the grading scheme |

#### Submissions Awaiting Grading (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `list_submissions_awaiting_grading` | read | List all submissions in a course that still need a human grade, sorted oldest-waiting first |

#### Course Submission Files (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `list_course_submission_files` | read | List every file attachment submitted by students across all assignments in a course — one entry per file, with original filename, file_id, and download URL |

#### Link Audit (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `audit_course_links` | read | Scan a course's pages, assignments, syllabus, and announcements for broken or outdated links and images — returns structured findings with location and reason |

#### Accessibility Audit (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `audit_course_accessibility` | read | Scan a course's content (pages, assignments, syllabus, announcements, and optionally quizzes) for structurally-detectable WCAG 2.1 accessibility problems — images missing or with low-quality alt text, non-descriptive link text, adjacent duplicate links, skipped/empty/overlong headings, and tables missing headers, header scope, or captions. Each finding includes a WCAG success criterion and severity. Requires instructor permissions. |

#### Student Search (1 tool)

| Tool | Type | Description |
|------|------|-------------|
| `find_student_across_courses` | read | Search the caller's teaching courses (active and, by default, concluded past-term courses) for a student by name, login, or email, reporting every matching course with the student's enrollment state and last activity |

#### Content Migrations (8 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_content_migrations` | read | List all content migrations for a course (most recent first) |
| `get_content_migration` | read | Get the status of a single content migration; while running, poll progress_url for live updates |
| `list_content_migration_types` | read | List available migration types (migrators) for a course — course_copy_importer, common_cartridge_importer, zip_file_importer, qti_converter, moodle_converter |
| `get_migration_selective_data` | read | Get the selective import tree for a migration in the waiting_for_select state — the content items available to selectively import |
| `get_migration_asset_id_mapping` | read | Get the old-to-new asset ID mapping for a completed migration |
| `list_migration_issues` | read | List issues (todo, warning, or error) encountered during a content migration |
| `create_content_migration` | write | Start a content migration (course copy, Common Cartridge import, zip import, QTI conversion, or Moodle conversion); returns immediately with a migration ID and progress_url to poll |
| `update_content_migration` | write | Send the selective-import choice (copy[all_X] or copy[type][id_Y] property strings from get_migration_selective_data) for a migration stuck in waiting_for_select, letting it continue |

#### Appointment Groups (8 tools)

| Tool | Type | Description |
|------|------|-------------|
| `list_appointment_groups` | read | List appointment groups (Canvas Scheduler sign-up slots); scope=reservable for groups students can reserve, scope=manageable for groups the current user manages |
| `get_appointment_group` | read | Get a single appointment group by ID, including its time slots and participant counts |
| `create_appointment_group` | write | Create a new appointment group (sign-up slots); provide at least one context_code and a title, and add new_appointments as [start_at, end_at] pairs to define time slots |
| `update_appointment_group` | write | Update an existing appointment group; publish=true makes a draft visible to participants, or add time slots via new_appointments |
| `delete_appointment_group` | write | Delete an appointment group and cancel any existing reservations; provide cancel_reason to notify participants |
| `list_appointment_group_users` | read | List participants (users) who have reserved a slot in an appointment group |
| `list_appointment_group_groups` | read | List student groups that have reserved a slot in an appointment group (when participant_type=Group) |
| `next_appointment` | read | Get the current user's next upcoming appointment across all (or specified) appointment groups |

#### Assignment Submission (2 tools)

| Tool | Type | Description |
|------|------|-------------|
| `upload_submission_file` | write | Upload a file to the authenticated student's own submission area for one assignment, as step 1 of an online_upload submission (step 2: pass the returned file id to submit_assignment). Opt-in tool: only available when the server was started with CANVAS_ENABLE_ASSIGNMENT_SUBMISSION. Content must be base64-encoded. This uploads only — nothing is submitted until submit_assignment is called. |
| `submit_assignment` | write | Submit the authenticated student's own work to an assignment. Opt-in tool: only available when the server was started with CANVAS_ENABLE_ASSIGNMENT_SUBMISSION. IMPORTANT: before calling, show the user exactly what will be submitted (assignment name, submission type, and full content/URL/file list) and get their explicit confirmation — submissions cannot be retracted and may consume a limited attempt. Submits as the token holder only; submitting on behalf of another user is not supported. For online_upload, first upload each file with upload_submission_file and pass the returned file ids. |

**Totals: 188 tools (125 read, 63 write).** On the stdio transport, when both `CANVAS_PSEUDONYMIZE_STUDENTS=true` and `CANVAS_PSEUDONYMIZE_REVERSE_LOOKUP=true` are set, `resolve_pseudonym` adds a 189th tool (read). The HTTP transport never registers it (BRU-2511), so its ceiling stays 188.

> **Maintenance reminder:** These counts are derived from `pnpm generate:manifests` (see `manifest.json`). When adding new tools, update the per-domain table above and re-run `pnpm generate:manifests` — do **not** update the count by hand. After updating the base count, also update the conditional-tool ordinal in the FERPA Mode section below: it must always equal **base + 1** (the `resolve_pseudonym` tool is never included in the base total).

## FERPA Mode

An opt-in server-side mode that pseudonymizes student personally identifiable information (PII) before it leaves the MCP server. Designed for US K-12 and higher-ed deployments where student names flowing into a third-party LLM pose compliance risk.

**Activation:** set `CANVAS_PSEUDONYMIZE_STUDENTS=true` in the environment before starting the server. The flag is evaluated once at startup and cannot be overridden by any tool argument, HTTP header, or session-level negotiation.

**What changes when enabled:**
- Every tool that returns a `CanvasUser`, an enrollment, a submission, a conversation, or an outcome result routes its output through the `Pseudonymizer` before the response is sent.
- Student names are replaced with stable, course-scoped labels (`Student 1`, `Student 2`, …). The same real Canvas `user_id` always maps to the same label within a course for the lifetime of the pseudonym map file.
- The pseudonym map is stored on the server operator's machine under XDG / `%APPDATA%` / `CANVAS_PSEUDONYM_DIR`. It never leaves the local machine.

**Conditional tool `resolve_pseudonym`:** on the **stdio transport**, when **both** `CANVAS_PSEUDONYMIZE_STUDENTS=true` and `CANVAS_PSEUDONYMIZE_REVERSE_LOOKUP=true` are set, a 184th tool is registered. It is never registered on the HTTP transport, where one pseudonym map is shared by callers holding different Canvas tokens (BRU-2511). It accepts a pseudonym label (e.g., `Student 7`) and a course ID and returns the resolved Canvas `user_id` (not the real name). Instructors who need to act on a specific student can look up the ID without the AI agent ever seeing the PII. The tool is intentionally absent when FERPA mode is off.

**Coverage enforcement:** `tests/pseudonym/coverage.test.ts` fails CI if any tool returning student PII is not wrapped. New tools that add `CanvasUser` or `user_name` fields must update `src/pseudonym/coverage.ts` and route through the appropriate `Pseudonymizer.anonymize*` method.

Full design: [`docs/superpowers/specs/2026-05-25-ferpa-pseudonymization.md`](./2026-05-25-ferpa-pseudonymization.md).

## MCP Resources

URI-addressable content that AI agents can read without calling tools:

| Resource | URI Pattern | Description |
|----------|-------------|-------------|
| Course Syllabus | `canvas://course/{courseId}/syllabus` | Syllabus HTML content |
| Assignment Description | `canvas://course/{courseId}/assignment/{assignmentId}/description` | Assignment instructions |

## Authentication

Every process resolves to exactly **one auth profile** at startup. The profile is a deployment fact chosen by the operator — never by a client — and it decides where the Canvas credential comes from and what, if anything, authenticates the inbound MCP connection. The profile names below are the live values of `AUTH_PROFILES` in `src/auth/profile.ts`.

| Profile | Transport | Canvas credential | Inbound MCP auth |
| --- | --- | --- | --- |
| `local_static_token` | stdio | `--token` / `CANVAS_API_TOKEN` | none — the client owns the process |
| `remote_static_token` | HTTP | `X-Canvas-Token` header, per request | none — the header *is* the credential |
| `oauth_brokered` | HTTP | brokered by this server via a Canvas Developer Key | MCP OAuth 2.1 bearer token |

`local_static_token` and `remote_static_token` shipped in v1.0. `oauth_brokered` shipped in **1.30.0** (PR #356, issue #302) — not "v1.2" as earlier drafts of this spec projected.

Library consumers bypass profile resolution entirely: `createCanvasMCPServer({ token, baseUrl })` takes a Canvas token the host app already holds, from whatever flow it uses (OAuth, LTI, personal token).

> **Note:** This section is a map, not the specification. The profile model, its decision table and the operator-facing setup live in [Canvas authentication modes](./2026-04-22-canvas-authentication-modes.md) and the [OAuth profile design](./2026-09-17-issue-302-mcp-oauth-profile.md); the deployment guide is [`docs/oauth-profile.md`](../../oauth-profile.md). Prefer those three when they disagree with this summary.

### Token storage

Storage differs by profile, and the difference is a security property worth stating precisely:

- **Static-token profiles store nothing.** The Canvas token arrives per request (or per process) and is never written to disk.
- **`oauth_brokered` necessarily stores tokens server-side.** Brokering a Canvas Developer Key means holding the Canvas access and refresh tokens behind each grant so they can be refreshed without re-prompting the user. `OAuthStore` (`src/auth/oauth/store.ts`) is the seam; `FileOAuthStore` (`src/auth/oauth/file-store.ts`) is the default on-disk implementation, which encrypts the snapshot with AES-256-GCM and writes it atomically. An embedder can replace the seam with a database.

Earlier revisions of this spec asserted "tokens are never stored server-side" without qualification. That is true of the two static-token profiles and false of `oauth_brokered`.

### Role-Based Tool Filtering

Canvas enforces permissions server-side. A student token trying to grade returns 403 regardless of which tools are registered. `--role` / `CANVAS_ROLE` (`student` | `teacher` | `admin`) narrows the *registered* tool list so a context-aware caller sees only what's relevant to it — implemented in `src/tools/roles.ts` (`ROLE_VISIBILITY`) against each tool's `audience`. This is a **client-side UX / context-reduction filter only**, not an authorization boundary: setting `CANVAS_ROLE=admin` does not grant admin powers, and Canvas still returns 403 if the token lacks the scope. Unlike `CANVAS_DESTRUCTIVE_TOOLS=block` (see Deliberate Constraints below), which is a real boundary — the server refuses to register the gated tools at all — this is a UX filter, not a security control. See [Role-based tool filtering](../../../README.md#role-based-tool-filtering) for the full role/tool-count breakdown.

## Tech Stack

| Component | Choice |
|-----------|--------|
| Language | TypeScript 5.x |
| Runtime | Node.js >=22 |
| MCP SDK | `@modelcontextprotocol/sdk` |
| Validation | `zod` |
| Package manager | `pnpm` |
| Bundler | `tsup` (ESM + CJS dual output) |
| Tests | `vitest` |
| Linting | `eslint` + `prettier` |
| Type checking | TypeScript strict mode |
| CI | GitHub Actions |
| Releases | release-please + npm publish |

Runtime dependencies: `@modelcontextprotocol/sdk`, `zod`, `@iarna/toml`, and `prompts` (the latter two power the init wizard's TOML config generation and interactive prompts). The Canvas client uses native `fetch` for HTTP requests.

## Release & CI/CD

### Conventional Commits

All commits follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — new tools, resources, features → minor version bump
- `fix:` — bug fixes → patch version bump
- `feat!:` or `BREAKING CHANGE:` — breaking changes → major version bump
- `chore:`, `docs:`, `ci:` — no version bump

### release-please

Automated release management via [release-please](https://github.com/googleapis/release-please):

- Runs on push to `main`
- Maintains a release PR that accumulates changes
- On merge of release PR: creates GitHub release, tags version, updates CHANGELOG.md
- Release PR title format: `chore(main): release canvas-lms-mcp vX.Y.Z`

### GitHub Actions Workflows

**ci.yml** — runs on every PR and push to `main`:
- Lint (`eslint` + `prettier`)
- Type check (`tsc --noEmit`)
- Test (`vitest run`)
- Build (`tsup`)

**release-please.yml** — runs on push to `main`:
- Runs release-please to create/update release PR
- On release created, three downstream jobs run in the same workflow:
  - `npm-publish` — builds and publishes to npm as `canvas-lms-mcp` via npm Trusted Publishing (OIDC)
  - `mcpb-bundle` — packs and uploads the `.mcpb` bundle to the GitHub release
  - `registry-publish` — syncs `server.json` and publishes to the MCP Registry

**audit.yml** — scheduled dependency and advisory audit.

## Agent Team

Five roles configured in `.claude/agents/`, optimized for an MCP server project with no UI:

### team-lead (opus)
- Project coordination, GitHub issues/PRs, specs
- Has `Agent` tool to dispatch work to other roles
- Owns README, CHANGELOG, release process

### architect (opus)
- MCP protocol design, Canvas API patterns, transport architecture
- Reviews tool definitions for consistency and completeness
- Ensures MCP SDK usage follows latest spec

### fullstack-dev (opus)
- Core implementation: Canvas client modules, tool handlers, transports, server factory
- Writes tool definitions with proper Zod schemas
- References Fjordbyte Canvas Integration patterns as blueprint

### qa-engineer (sonnet)
- Unit tests for Canvas client modules (mocked Canvas API responses)
- Integration tests for MCP tool handlers
- Transport smoke tests

### devops-engineer (sonnet)
- GitHub Actions CI/CD pipeline
- release-please configuration
- npm publish workflow
- Docker support for HTTP server mode

### CLAUDE.md

The repo's CLAUDE.md will include:
- Commands: `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm lint`
- Architecture overview matching this spec
- Canvas API client patterns and conventions
- Tool naming and registration conventions
- Transport entry points and deployment modes
- Conventional commit requirements

## MCP Tool Annotations

All tools include MCP tool annotations to help clients (Claude, ChatGPT) make safety decisions:

| Annotation | Applied to | Effect |
|------------|-----------|--------|
| `readOnlyHint: true` | All 124 read tools | Clients may auto-execute without confirmation |
| `destructiveHint: true` | All 60 write tools | Clients should ask for user confirmation before executing |
| `idempotentHint: true` | `grade_submission`, `submit_rubric_assessment`, `score_quiz_question` | Safe to retry — re-grading with same value is a no-op |
| `openWorldHint: true` | All tools | Tools interact with external Canvas API |

## Testing Strategy

### Unit Tests (Canvas client)

Each `src/canvas/` module has corresponding tests in `tests/canvas/`. Tests mock Canvas API responses using `msw` (Mock Service Worker) or a lightweight fetch mock:

- Successful responses with realistic Canvas data shapes
- Pagination (multi-page responses with Link headers)
- Error responses (401, 403, 404, 500)
- Envelope pagination for quiz endpoints

### MCP Tool Handler Tests

Each `src/tools/` module has corresponding tests in `tests/tools/`. Tests use a mock `CanvasClient` to verify:

- Tool input validation (Zod schema enforcement)
- Correct delegation to Canvas client methods
- Error handling — Canvas errors mapped to structured MCP error content
- Tool annotations are correctly set

### Transport Smoke Tests

Lightweight tests that verify:

- stdio transport starts and responds to MCP `initialize` handshake
- HTTP transport starts a server and responds to health check
- Library export creates a functional server instance

### No Canvas Sandbox Required

All tests run against mocked responses — no live Canvas instance needed for CI. Integration tests against a real Canvas instance are optional and documented for local development only.

## AI Agent Documentation

### AGENTS.md

A single-file guide at the repo root for external AI agents consuming the codebase. Includes:

- Complete tool inventory with parameters and return types
- Example prompts for each tool category
- Architecture overview for agents making code changes
- Conventional commit requirements
- Testing and build commands

This mirrors what `vishalsachdev/canvas-mcp` does — agents that clone or access the repo get immediate context.

### Agent Skills

The skills this repo actually ships live in the top-level `skills/` tree — one directory per skill, each with a `SKILL.md` — and reach Claude Code through the plugin manifests in `.claude-plugin/`:

| Surface | What it is |
|---------|------------|
| `skills/` | Educator and student Canvas workflow skills (grading passes, week planning, course QC, at-risk sweeps, accessibility sweeps, …). An end-user product surface, not dev tooling. |
| `.claude-plugin/plugin.json` | Claude Code plugin manifest — bundles this MCP server together with the `skills/` tree, and declares the `userConfig` fields (token, base URL, FERPA flags) |
| `.claude-plugin/marketplace.json` | Single-plugin marketplace, so `/plugin marketplace add bruchris/canvas-lms-mcp` resolves |

The skill count is derived, never hand-maintained: `tests/docs/skill-count-consistency.test.ts` counts the directories under `skills/` that contain a `SKILL.md` and fails CI if `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `README.md` or `docs/index.html` disagrees. **Do not write a skill count into this spec.**

> **Never built (BRU-2681).** This section originally planned two _dev-team_ skills — `canvas-lms-api` (a Canvas REST API reference copied from the Fjordbyte repo as a blueprint) and `mcp-sdk-patterns` (`@modelcontextprotocol/sdk` usage patterns) — installed in `.claude/skills/` and mirrored from a canonical `.agents/skills/`. Neither directory was ever committed: `git log --diff-filter=D -- .claude/skills .agents` is empty, so they were planned and never built rather than built and removed. The dev team has worked from `.claude/CLAUDE.md`, `AGENTS.md` and `.claude/agents/` instead. The plan is recorded here; the two directories are gone from the layout block above, because that block is a claim about what the repo contains and is ~~now gated end-to-end~~ gated by `tests/docs/oauth-profile-doc-consistency.test.ts`. **Corrected 2026-10-09 (BRU-2818):** "end-to-end" overstated it. The gate was one-directional when this paragraph was written — spec → repo only — so it caught a row naming a path that does not exist but never a path that shipped without a row, and a backlog of unlisted top-level `src/` entries had accumulated behind the gap, `src/pseudonym/` since 1.17.0. The repo → spec direction is now asserted as well, for the top level of `src/`; the block's deeper enumerations stay one-directional until BRU-2820 settles what they are for.

### CLAUDE.md

Comprehensive project instructions (detailed in Agent Team section) that teach any Claude Code session how to:

- Run dev/build/test/lint commands
- Navigate the modular architecture
- Add new tools following the established pattern
- Follow conventional commit conventions
- Understand the transport and deployment modes

## End-User Documentation

### README.md

The primary entry point. Includes:

- One-line install (`npx canvas-lms-mcp`)
- Configuration examples for Claude Desktop, Cursor, VS Code, ChatGPT
- Quick start with 5 example prompts
- Complete tool inventory table
- Links to detailed guides

### docs/student-guide.md

Getting started for students:

- How to get a Canvas personal access token
- Configuration for their MCP client
- Example prompts: "What's due this week?", "Show my grades", "What peer reviews do I need?"
- What tools are available to students (read-only access to their own data)

### docs/educator-guide.md

Getting started for educators/TAs:

- Setup and token generation
- Grading workflows: single submission, rubric-based, quiz scoring
- Example prompts for common instructor tasks
- Write operations available and what they do
- Privacy considerations (tokens, data handling)

## Docker Support

A `Dockerfile` for HTTP server mode deployment:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile --prod
COPY dist/ ./dist/
EXPOSE 3001
CMD ["node", "dist/http.js"]
```

- Multi-stage build for minimal image size
- Runs HTTP transport on configurable port
- Auth via request headers (no secrets baked into image)
- Health check endpoint for container orchestration
- `docker-compose.yml` included for local development

## Integration Patterns

The MCP server supports three integration patterns for applications that work with Canvas LMS:

### Pattern 1: Dev-time MCP (agent tooling)

Add the MCP server to your project's `.mcp.json` so AI agents working on your codebase can query Canvas directly during development — reading course structures, checking submission formats, verifying API responses.

```json
{
  "mcpServers": {
    "canvas": {
      "command": "npx",
      "args": ["canvas-lms-mcp"],
      "env": {
        "CANVAS_API_TOKEN": "dev-token",
        "CANVAS_BASE_URL": "https://institution.instructure.com"
      }
    }
  }
}
```

### Pattern 2: Shared Canvas client (library import)

Import the Canvas client layer directly as an npm dependency, bypassing the MCP protocol entirely. Useful for backend services, background jobs, or API routes that need Canvas data without MCP overhead.

```typescript
import { CanvasClient } from 'canvas-lms-mcp/canvas'

const canvas = new CanvasClient({ token, baseUrl })
const submissions = await canvas.submissions.list(courseId, assignmentId)
```

This exposes the same modular client (`courses`, `assignments`, `submissions`, etc.) as a standalone library with full TypeScript types, pagination, and error handling.

### Pattern 3: Runtime MCP (agentic features)

For applications with AI agents that need to autonomously interact with Canvas (e.g., AI teaching assistants, chatbots, grading agents), connect via `@ai-sdk/mcp` at runtime:

```typescript
import { createCanvasMCPServer } from 'canvas-lms-mcp'
import { experimental_createMCPClient } from '@ai-sdk/mcp'

const server = createCanvasMCPServer({ token, baseUrl })
const client = await experimental_createMCPClient({ server })
```

The AI agent uses MCP tools during conversation to read Canvas data and take actions (grade, comment, etc.).

### Which pattern to use

| Pattern | When | Overhead |
|---------|------|----------|
| Dev-time MCP | AI agents assisting with development | None (dev only) |
| Shared client | Backend services, API routes, background jobs | Minimal (direct function calls) |
| Runtime MCP | AI agents interacting with users about Canvas | MCP protocol layer |

These patterns are documented in `docs/integration-guide.md` in the repo.

## Repo Scaffolding

The repo (`bruchris/canvas-lms-mcp`) will be initialized with a complete foundation before any tool implementation begins:

- Spec files and design documentation
- `.claude/` with agent team definitions, CLAUDE.md, settings.json
- ~~`.agents/skills/` with dev team skills~~ — planned on 2026-04-12 and never built; see [Agent Skills](#agent-skills) (BRU-2681)
- `.github/workflows/` with CI, release-please (incl. npm publish), and scheduled `audit.yml`
- `AGENTS.md`, `LICENSE` (MIT), base `README.md`
- `package.json`, TypeScript config, ESLint, Prettier, Vitest
- `Dockerfile`, `docker-compose.yml`

This repo is then linked to the Paperclip AI project board so the team can begin implementation immediately with full AI tooling pre-configured.

## Explicitly Out of Scope

### v1.0 exclusions (as planned 2026-04-12)

**10 of the 11 entries below have since shipped.** Each one now says where, following the
precedent the OAuth entry already set in this list; the 2026-04-12 decision itself is preserved
as the un-annotated part of each line. Two caveats on reading it as a historical record:

- **No `1.0.0` was ever released.** The tag sequence runs `0.6.0` → `1.1.0`, both on
  2026-04-17 (`git tag -l 'canvas-lms-mcp-v1.0*'` is empty), so "v1.0" names a planning
  milestone and not a shipped version. Five entries — creation/deletion, enrollment management,
  course settings, account admin tools and file uploads — shipped in **0.5.0**, i.e. *before*
  the jump to `1.x`. They were never excluded from a shipped `1.x` server, so this list
  cannot be read as a true record of what the first release left out.
- There is deliberately **no CI gate** on these annotations. Three entries are prose concepts
  with no key in `docs/generated/tool-manifest.json`, so a gate would need a hand-maintained
  prose-to-tool mapping — the wrong-oracle shape BRU-2530 removed. Tool *counts* elsewhere in
  this document are gated; these annotations are a one-time prose pass (BRU-2695).

- Course/assignment/quiz/module creation or deletion — **shipped**: `create_course`,
  `create_assignment`, `create_module`, `delete_assignment`, `delete_page` and
  `delete_discussion` in 0.5.0; `create_new_quiz` in 1.15.0
- Enrollment management (add/drop students) — **shipped in 0.5.0** as `enroll_user` and
  `remove_enrollment`
- Course settings modification — **shipped in 0.5.0** as `update_course`
- Account admin tools — **shipped**: `list_accounts`, `get_account`, `list_account_users`
  and `list_account_courses` in 0.5.0; `list_account_notifications` in 1.23.0
- File uploads to Canvas (read-only file access) — **shipped in 0.5.0** as `upload_file` and
  `delete_file`
- Code execution sandbox — **still excluded**, and the only one of the eleven entries in this
  list that is not shipped
- Accessibility auditing — **shipped in 1.23.0** as `audit_course_accessibility`
- FERPA anonymization — **shipped in 1.17.0** as the `Pseudonymizer` (`src/pseudonym/`,
  `CANVAS_PSEUDONYMIZE_STUDENTS`)
- Role-based tool filtering (Canvas enforces permissions) — **shipped in 1.4.0** as the
  `ToolAudience` tag resolved by `getPrimaryAudience()`. The parenthetical rationale no
  longer holds either — see "Canvas is not the sole permission authority" under
  [Deliberate constraints](#deliberate-constraints) below
- Skills.sh skill definitions (v1.1) — **shipped in 1.9.0** (PR #90) as the top-level
  `skills/` tree, not in 1.1; see [Agent Skills](#agent-skills)
- OAuth 2.0 flow — **shipped in 1.30.0** as the `oauth_brokered` profile

### Deliberate constraints
- Destructive write operations are opt-out, not opt-in: 63 write tools ship, including 14 `delete_*` tools, but `CANVAS_DESTRUCTIVE_TOOLS=block` (v1.29.0, PR #337) makes the server refuse to register 12 of those deletes at all — "a real boundary, not a UX filter". The other two (`delete_peer_review`, `delete_module_item`) stay registered by design and are named as such in the README, so the gap is visible rather than implied (see [Destructive tool policy](../../../README.md#destructive-tool-policy)). All three numbers are CI-gated against the generated manifest (BRU-2695) — do not hand-edit them
- ~~No account-level admin tools~~ — **false since 0.5.0**: `list_accounts`, `get_account`, `list_account_users`, `list_account_courses` and `list_account_notifications` all ship. Unlike the exclusions above, this list is written in the present tense, so the line is struck rather than annotated (BRU-2695)
- No Canvas user CRUD, deliberately: Canvas exposes `POST /accounts/:id/users`, `PUT /users/:id` and `DELETE /accounts/:id/users/:id`, and this server wraps none of them. Creating, renaming or deleting a Canvas *account* is identity-provider work — on most instances it is SIS- or LDAP-driven, it is root-account-admin-only, and a deleted user cannot be restored through the API. The server reads users (`get_user`, `search_users`, `list_account_users`) and manages the reversible layer above them, course membership, through `enroll_user` and `remove_enrollment` (BRU-3129)
- No Classic-quiz authoring, deliberately — author in New Quizzes instead: there is no Classic quiz-creation or quiz-question-authoring tool, because Instructure's own direction is Quizzes.Next, so the authoring surface this server ships is `create_new_quiz` and `create_new_quiz_item`. Classic quizzes stay fully readable and gradeable (`list_quizzes`, `get_quiz`, `list_quiz_questions`, `list_quiz_submissions`, `score_quiz_question`), and the two Classic deletes are gated by `CANVAS_DESTRUCTIVE_TOOLS=block` like every other irreversible delete (BRU-3129)
- Canvas is not the sole permission authority: the MCP server makes its own access-control decisions in two places — `CANVAS_DESTRUCTIVE_TOOLS=block` above, and `Pseudonymizer({ sharedAcrossCallers: true })` (PR #344), which makes the server refuse to register `resolve_pseudonym` on the HTTP transport regardless of configuration

## Versioning Roadmap

| Version | Scope |
|---------|-------|
| **v1.0** | Core MCP tools (~41), resources, stdio + HTTP transports, personal token auth, npm package with library export, CI/CD with release-please |
| **v1.1** | Skills.sh skill definitions (grading workflows: rubric grading, essay grading, batch grading, pass/fail, quiz scoring) — **shipped in 1.9.0** (PR #90), not 1.1 |
| **1.30.0** (shipped) | OAuth 2.0 authentication support (`oauth_brokered` profile) |
| **v2.0** | Plugin architecture (enable/disable tool domains via config), hosted service mode |

This table is the roadmap as drawn on 2026-04-12. No `1.0.0` was ever released — the tags go
`0.6.0` → `1.1.0`, both on 2026-04-17 — so the **v1.0** row describes the initial scope
target rather than a shipped version. For what exists today, read
`docs/generated/tool-manifest.json`, which is generated from the registry.

## Competitive Landscape

Two existing Canvas MCP servers informed this design:

- [vishalsachdev/canvas-mcp](https://github.com/vishalsachdev/canvas-mcp) — Python, 87+ tools, 8 agent skills, FERPA anonymization, accessibility auditing, hosted at mcp.illinihunt.org
- [DMontgomery40/mcp-canvas-lms](https://github.com/DMontgomery40/mcp-canvas-lms) — TypeScript, 50+ tools, account admin, Docker/K8s ready

This project differentiates by:
1. **Library-importable** — use as npm package inside applications, not just standalone
2. **Three deployment modes** — stdio, HTTP, and in-process library
3. **Standalone Canvas client export** — `canvas-lms-mcp/canvas` usable without MCP protocol, as a pure TypeScript Canvas API client
4. **Clean modular architecture** — Canvas client fully independent of MCP, reusable
5. **Three integration patterns** — dev-time MCP, shared client library, runtime MCP for agentic features
6. **Grading-focused writes** — safer default than full CRUD
7. **Skills.sh integration** (shipped in 1.9.0) — pre-built grading workflows

## Subsequent Specs

| Spec | Topic |
|------|-------|
| [2026-05-13-new-quizzes-tools.md](./2026-05-13-new-quizzes-tools.md) | New Quizzes (LTI) domain design — 8 tools for creating and managing New Quizzes and quiz items |
8. **OAuth support** (shipped in 1.30.0) — for LTI/OAuth app integration

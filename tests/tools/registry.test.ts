import { describe, it, expect } from 'vitest'
import { registerAllTools, getAllTools } from '../../src/tools'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import type { CanvasClient } from '../../src/canvas'

function buildFullMockCanvas(): CanvasClient {
  return {
    courses: {
      list: async () => [],
      get: async () => ({}),
      getSyllabus: async () => null,
      create: async () => ({}),
      update: async () => ({}),
    },
    assignments: {
      list: async () => [],
      get: async () => ({}),
      listGroups: async () => [],
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => undefined,
      listOverrides: async () => [],
      createOverride: async () => ({}),
    },
    submissions: {
      list: async () => [],
      get: async () => ({}),
      grade: async () => ({}),
      comment: async () => ({}),
      listMy: async () => [],
      listForStudents: async () => [],
      submit: async () => ({}),
    },
    rubrics: {
      list: async () => [],
      get: async () => ({}),
      getAssessment: async () => ({}),
      submitAssessment: async () => ({}),
      create: async () => ({}),
      associate: async () => ({}),
      delete: async () => ({}),
    },
    quizzes: {
      list: async () => [],
      get: async () => ({}),
      listSubmissions: async () => [],
      listQuestions: async () => [],
      getSubmissionAnswers: async () => [],
      scoreQuestion: async () => {},
      getSubmissionEvents: async () => [],
      setExtension: async () => [],
      delete: async () => ({}),
      deleteQuestion: async () => undefined,
    },
    files: {
      list: async () => [],
      listFolders: async () => [],
      get: async () => ({}),
      upload: async () => ({}),
      delete: async () => undefined,
      download: async () => ({}),
      uploadToSubmission: async () => ({}),
    },
    gradebookHistory: {
      listDays: async () => [],
      getDay: async () => [],
      listSubmissions: async () => [],
      getFeed: async () => [],
    },
    users: {
      listStudents: async () => [],
      get: async () => ({}),
      getProfile: async () => ({}),
      searchUsers: async () => [],
      listCourseUsers: async () => [],
      getUpcomingAssignments: async () => [],
    },
    groups: { list: async () => [], listMembers: async () => [] },
    enrollments: {
      list: async () => [],
      listForCourse: async () => [],
      enroll: async () => ({}),
      remove: async () => ({}),
      listMyGrades: async () => [],
    },
    discussions: {
      list: async () => [],
      get: async () => ({}),
      listAnnouncements: async () => [],
      postEntry: async () => ({}),
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => undefined,
    },
    modules: {
      list: async () => [],
      get: async () => ({}),
      listItems: async () => [],
      getCourseStructure: async () => ({
        modules: [],
        summary: { total_modules: 0, total_items: 0, items_by_type: {} },
      }),
      listWithItems: async () => [],
      create: async () => ({}),
      update: async () => ({}),
      createItem: async () => ({}),
      updateItem: async () => ({}),
      deleteItem: async () => ({}),
    },
    pages: {
      list: async () => [],
      get: async () => ({}),
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => undefined,
      listWithBodies: async () => [],
    },
    calendar: {
      list: async () => [],
      createEvent: async () => ({}),
      updateEvent: async () => ({}),
    },
    conversations: {
      list: async () => [],
      get: async () => ({}),
      getUnreadCount: async () => ({ unread_count: 0 }),
      send: async () => [],
    },
    peerReviews: {
      listForAssignment: async () => [],
      listForSubmission: async () => [],
      create: async () => ({}),
      delete: async () => undefined,
    },
    accounts: {
      get: async () => ({}),
      list: async () => [],
      listSubAccounts: async () => [],
      listCourses: async () => [],
      listUsers: async () => [],
      getReports: async () => [],
      listNotifications: async () => [],
    },
    analytics: {
      searchContentType: async () => [],
      getCourseActivity: async () => [],
      getStudentActivity: async () => ({}),
      getCourseActivityStream: async () => [],
      getStudentSummaries: async () => [],
      getAssignmentAnalytics: async () => [],
    },
    outcomes: {
      getRootOutcomeGroup: async () => ({}),
      listOutcomeGroups: async () => [],
      listOutcomeGroupLinks: async () => [],
      getOutcomeGroup: async () => ({}),
      listGroupOutcomes: async () => [],
      listGroupSubgroups: async () => [],
      getOutcome: async () => ({}),
      getOutcomeAlignments: async () => [],
      getOutcomeResults: async () => ({ outcome_results: [] }),
      getOutcomeRollups: async () => ({ rollups: [] }),
      getOutcomeContributingScores: async () => ({ scores: [] }),
      getOutcomeMasteryDistribution: async () => ({ outcomes: [] }),
    },
    dashboard: {
      getDashboardCards: async () => [],
      getTodoItems: async () => [],
      getUpcomingEvents: async () => [],
      getMissingSubmissions: async () => [],
    },
    newQuizzes: {
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => undefined,
      listItems: async () => [],
      getItem: async () => ({}),
      createItem: async () => ({}),
      updateItem: async () => ({}),
      deleteItem: async () => undefined,
      setAccommodation: async () => ({}),
      setQuizAccommodation: async () => ({}),
      getAccommodation: async () => null,
    },
    contentExports: {
      create: async () => ({}),
      get: async () => ({}),
      list: async () => [],
    },
    contentMigrations: {
      list: async () => [],
      get: async () => ({}),
      listMigrators: async () => [],
      getSelectiveData: async () => [],
      getAssetIdMapping: async () => ({}),
      listMigrationIssues: async () => [],
      create: async () => ({}),
    },
    gradingStandards: {
      listForCourse: async () => [],
      listForAccount: async () => [],
      createForCourse: async () => ({}),
      createForAccount: async () => ({}),
    },
    appointmentGroups: {
      list: async () => [],
      get: async () => ({}),
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => undefined,
      listUsers: async () => [],
      listGroups: async () => [],
      nextAppointment: async () => [],
    },
    activityStream: {
      getSummary: async () => [],
      getStream: async () => [],
    },
    planner: {
      listItems: async () => [],
    },
  } as unknown as CanvasClient
}

describe('getAllTools', () => {
  it('returns an array of tool definitions', () => {
    const tools = getAllTools(buildFullMockCanvas())
    expect(Array.isArray(tools)).toBe(true)
  })

  it('returns all 186 default tools across all domains (188 with assignmentSubmission)', () => {
    const tools = getAllTools(buildFullMockCanvas())
    const names = tools.map((t) => t.name)

    // Health (1)
    expect(names).toContain('health_check')
    // Courses (5)
    expect(names).toContain('list_courses')
    expect(names).toContain('get_course')
    expect(names).toContain('get_syllabus')
    expect(names).toContain('create_course')
    expect(names).toContain('update_course')
    // Assignments (6)
    expect(names).toContain('list_assignments')
    expect(names).toContain('get_assignment')
    expect(names).toContain('list_assignment_groups')
    expect(names).toContain('create_assignment')
    expect(names).toContain('update_assignment')
    expect(names).toContain('delete_assignment')
    // Submissions (4)
    expect(names).toContain('list_submissions')
    expect(names).toContain('get_submission')
    expect(names).toContain('grade_submission')
    expect(names).toContain('comment_on_submission')
    // Submission Files (1)
    expect(names).toContain('list_course_submission_files')
    // Rubrics (7)
    expect(names).toContain('list_rubrics')
    expect(names).toContain('get_rubric')
    expect(names).toContain('get_rubric_assessment')
    expect(names).toContain('submit_rubric_assessment')
    expect(names).toContain('create_rubric')
    expect(names).toContain('attach_rubric')
    expect(names).toContain('delete_rubric')
    // Quizzes (7)
    expect(names).toContain('list_quizzes')
    expect(names).toContain('get_quiz')
    expect(names).toContain('list_quiz_submissions')
    expect(names).toContain('list_quiz_questions')
    expect(names).toContain('get_quiz_submission_answers')
    expect(names).toContain('delete_quiz')
    expect(names).toContain('delete_quiz_question')
    expect(names).toContain('score_quiz_question')
    expect(names).toContain('get_quiz_submission_events')
    // Files (6)
    expect(names).toContain('list_files')
    expect(names).toContain('list_folders')
    expect(names).toContain('get_file')
    expect(names).toContain('upload_file')
    expect(names).toContain('delete_file')
    expect(names).toContain('download_file')
    // Gradebook History (4)
    expect(names).toContain('list_gradebook_history_days')
    expect(names).toContain('get_gradebook_history_day')
    expect(names).toContain('list_gradebook_history_submissions')
    expect(names).toContain('get_gradebook_history_feed')
    // Users (5)
    expect(names).toContain('list_students')
    expect(names).toContain('get_user')
    expect(names).toContain('get_profile')
    expect(names).toContain('search_users')
    expect(names).toContain('list_course_users')
    // Groups (8)
    expect(names).toContain('list_groups')
    expect(names).toContain('list_group_members')
    expect(names).toContain('list_group_categories')
    expect(names).toContain('create_group_category')
    expect(names).toContain('create_group')
    expect(names).toContain('delete_group')
    expect(names).toContain('add_group_member')
    expect(names).toContain('remove_group_member')
    // Enrollments (4)
    expect(names).toContain('list_enrollments')
    expect(names).toContain('list_course_enrollments')
    expect(names).toContain('enroll_user')
    expect(names).toContain('remove_enrollment')
    // Discussions (9)
    expect(names).toContain('list_discussions')
    expect(names).toContain('get_discussion')
    expect(names).toContain('list_group_discussions')
    expect(names).toContain('get_group_discussion')
    expect(names).toContain('list_announcements')
    expect(names).toContain('post_discussion_entry')
    expect(names).toContain('create_discussion')
    expect(names).toContain('update_discussion')
    expect(names).toContain('delete_discussion')
    // Modules (11)
    expect(names).toContain('list_modules')
    expect(names).toContain('get_module')
    expect(names).toContain('list_module_items')
    expect(names).toContain('get_course_structure')
    expect(names).toContain('view_course_structure')
    expect(names).toContain('create_module')
    expect(names).toContain('update_module')
    expect(names).toContain('delete_module')
    expect(names).toContain('create_module_item')
    expect(names).toContain('update_module_item')
    expect(names).toContain('delete_module_item')
    // Pages (5)
    expect(names).toContain('list_pages')
    expect(names).toContain('get_page')
    expect(names).toContain('create_page')
    expect(names).toContain('update_page')
    expect(names).toContain('delete_page')
    // Calendar (3)
    expect(names).toContain('list_calendar_events')
    expect(names).toContain('create_calendar_event')
    expect(names).toContain('update_calendar_event')
    // Conversations (4)
    expect(names).toContain('list_conversations')
    expect(names).toContain('get_conversation')
    expect(names).toContain('get_conversation_unread_count')
    expect(names).toContain('send_conversation')
    // Peer Reviews (4)
    expect(names).toContain('list_peer_reviews')
    expect(names).toContain('get_submission_peer_reviews')
    expect(names).toContain('create_peer_review')
    expect(names).toContain('delete_peer_review')
    // Accounts (8)
    expect(names).toContain('get_account')
    expect(names).toContain('list_accounts')
    expect(names).toContain('list_sub_accounts')
    expect(names).toContain('list_account_courses')
    expect(names).toContain('list_account_users')
    expect(names).toContain('get_account_reports')
    expect(names).toContain('list_account_notifications')
    expect(names).toContain('view_account_notifications')
    // Analytics & Search (5)
    expect(names).toContain('search_course_content')
    expect(names).toContain('get_course_analytics')
    expect(names).toContain('get_student_analytics')
    expect(names).toContain('get_course_activity_stream')
    expect(names).toContain('get_assignment_analytics')
    // Outcomes (12)
    expect(names).toContain('get_root_outcome_group')
    expect(names).toContain('list_outcome_groups')
    expect(names).toContain('list_outcome_group_links')
    expect(names).toContain('get_outcome_group')
    expect(names).toContain('list_outcome_group_outcomes')
    expect(names).toContain('list_outcome_group_subgroups')
    expect(names).toContain('get_outcome')
    expect(names).toContain('get_outcome_alignments')
    expect(names).toContain('get_outcome_results')
    expect(names).toContain('get_outcome_rollups')
    expect(names).toContain('get_outcome_contributing_scores')
    expect(names).toContain('get_outcome_mastery_distribution')
    // Student (8)
    expect(names).toContain('get_my_courses')
    expect(names).toContain('get_my_grades')
    expect(names).toContain('get_my_submissions')
    expect(names).toContain('get_my_upcoming_assignments')
    expect(names).toContain('get_my_submission_feedback')
    expect(names).toContain('get_my_activity_stream_summary')
    expect(names).toContain('get_my_activity_stream')
    expect(names).toContain('list_my_planner_items')
    // Dashboard (4)
    expect(names).toContain('get_dashboard_cards')
    expect(names).toContain('get_todo_items')
    expect(names).toContain('get_upcoming_events')
    expect(names).toContain('get_missing_submissions')
    // New Quizzes (8)
    expect(names).toContain('create_new_quiz')
    expect(names).toContain('update_new_quiz')
    expect(names).toContain('delete_new_quiz')
    expect(names).toContain('list_new_quiz_items')
    expect(names).toContain('get_new_quiz_item')
    expect(names).toContain('create_new_quiz_item')
    expect(names).toContain('update_new_quiz_item')
    expect(names).toContain('delete_new_quiz_item')
    // Attention (2)
    expect(names).toContain('list_submission_comments_needing_attention')
    expect(names).toContain('list_students_needing_attention')
    // Content Exports (3)
    expect(names).toContain('create_content_export')
    expect(names).toContain('get_content_export')
    expect(names).toContain('list_content_exports')
    // Grading Standards (3)
    expect(names).toContain('list_grading_standards')
    expect(names).toContain('create_grading_standard')
    expect(names).toContain('apply_grading_standard_to_course')
    // Quiz Accommodations (2)
    expect(names).toContain('set_student_quiz_accommodation')
    expect(names).toContain('list_student_quiz_accommodations')
    // New Quiz Accommodations (2)
    expect(names).toContain('set_student_new_quiz_accommodation')
    expect(names).toContain('list_student_new_quiz_accommodations')
    // Assignment Overrides (3)
    expect(names).toContain('list_assignment_overrides')
    expect(names).toContain('create_assignment_override')
    expect(names).toContain('set_student_assignment_dates')
    // Course Setup (1)
    expect(names).toContain('check_course_setup')
    // Grade Explanation (1)
    expect(names).toContain('explain_grade')
    // Grading Policy (1)
    expect(names).toContain('explain_grading_policy')
    // Link Audit (1)
    expect(names).toContain('audit_course_links')
    // Accessibility Audit (1)
    expect(names).toContain('audit_course_accessibility')
    // Submissions Awaiting Grading (1)
    expect(names).toContain('list_submissions_awaiting_grading')
    // Files (1)
    expect(names).toContain('find_duplicate_files')
    // Quiz Question Responses (1)
    expect(names).toContain('get_quiz_question_responses')
    // Grade Projection (1)
    expect(names).toContain('project_grade')
    // Appointment Groups (8)
    expect(names).toContain('list_appointment_groups')
    expect(names).toContain('get_appointment_group')
    expect(names).toContain('create_appointment_group')
    expect(names).toContain('update_appointment_group')
    expect(names).toContain('delete_appointment_group')
    expect(names).toContain('list_appointment_group_users')
    expect(names).toContain('list_appointment_group_groups')
    expect(names).toContain('next_appointment')

    expect(tools).toHaveLength(186)
  })

  it('returns 188 tools when assignmentSubmission feature flag is enabled', () => {
    const tools = getAllTools(buildFullMockCanvas(), undefined, undefined, {
      assignmentSubmission: true,
    })
    expect(tools).toHaveLength(188)
    expect(tools.map((t) => t.name)).toContain('submit_assignment')
    expect(tools.map((t) => t.name)).toContain('upload_submission_file')
  })

  it('all tools have openWorldHint: true', () => {
    const tools = getAllTools(buildFullMockCanvas())
    for (const tool of tools) {
      expect(tool.annotations.openWorldHint).toBe(true)
    }
  })

  it('write tools have destructiveHint: true', () => {
    const writeToolNames = [
      'create_assignment',
      'update_assignment',
      'delete_assignment',
      'grade_submission',
      'comment_on_submission',
      'submit_rubric_assessment',
      'create_rubric',
      'attach_rubric',
      'delete_rubric',
      'score_quiz_question',
      'delete_quiz',
      'delete_quiz_question',
      'post_discussion_entry',
      'create_discussion',
      'update_discussion',
      'delete_discussion',
      'send_conversation',
      'create_peer_review',
      'delete_peer_review',
      'create_group_category',
      'create_group',
      'delete_group',
      'add_group_member',
      'remove_group_member',
      'create_module',
      'update_module',
      'delete_module',
      'create_module_item',
      'update_module_item',
      'delete_module_item',
      'create_page',
      'update_page',
      'delete_page',
      'enroll_user',
      'remove_enrollment',
      'upload_file',
      'delete_file',
      'create_calendar_event',
      'update_calendar_event',
      'create_course',
      'update_course',
      'create_new_quiz',
      'update_new_quiz',
      'delete_new_quiz',
      'create_new_quiz_item',
      'update_new_quiz_item',
      'delete_new_quiz_item',
      'create_content_export',
      'create_content_migration',
      'update_content_migration',
      'create_grading_standard',
      'apply_grading_standard_to_course',
      'set_student_quiz_accommodation',
      'set_student_new_quiz_accommodation',
      'create_assignment_override',
      'create_assignment_group',
      'update_assignment_group',
      'set_student_assignment_dates',
      'create_appointment_group',
      'update_appointment_group',
      'delete_appointment_group',
    ]
    const tools = getAllTools(buildFullMockCanvas())
    for (const name of writeToolNames) {
      const tool = tools.find((t) => t.name === name)!
      expect(tool.annotations.destructiveHint).toBe(true)
    }
  })

  it('exposes get_quiz_submission_events to the student role (shared audience)', () => {
    // The #182 user story serves "a student reviewing their own attempt", so the
    // tool is tagged `shared` and must survive student-role filtering.
    const studentTools = getAllTools(buildFullMockCanvas(), undefined, 'student').map((t) => t.name)
    expect(studentTools).toContain('get_quiz_submission_events')
    const teacherTools = getAllTools(buildFullMockCanvas(), undefined, 'teacher').map((t) => t.name)
    expect(teacherTools).toContain('get_quiz_submission_events')
  })

  it('exposes list_account_notifications and view_account_notifications to the student role (shared audience)', () => {
    // #442 Phase 1T (BRU-3133): these return the current user's institution-wide
    // notices, not account-admin data, so despite living in the `accounts`
    // domain (admin by default) they are tagged `shared` and must survive
    // student-role filtering.
    const studentTools = getAllTools(buildFullMockCanvas(), undefined, 'student').map((t) => t.name)
    expect(studentTools).toContain('list_account_notifications')
    expect(studentTools).toContain('view_account_notifications')
    const teacherTools = getAllTools(buildFullMockCanvas(), undefined, 'teacher').map((t) => t.name)
    expect(teacherTools).toContain('list_account_notifications')
    expect(teacherTools).toContain('view_account_notifications')
  })

  it('read tools have readOnlyHint: true', () => {
    const writeToolNames = new Set([
      'create_assignment',
      'update_assignment',
      'delete_assignment',
      'grade_submission',
      'comment_on_submission',
      'submit_rubric_assessment',
      'create_rubric',
      'attach_rubric',
      'delete_rubric',
      'score_quiz_question',
      'delete_quiz',
      'delete_quiz_question',
      'post_discussion_entry',
      'create_discussion',
      'update_discussion',
      'delete_discussion',
      'send_conversation',
      'create_peer_review',
      'delete_peer_review',
      'create_group_category',
      'create_group',
      'delete_group',
      'add_group_member',
      'remove_group_member',
      'create_module',
      'update_module',
      'delete_module',
      'create_module_item',
      'update_module_item',
      'delete_module_item',
      'create_page',
      'update_page',
      'delete_page',
      'enroll_user',
      'remove_enrollment',
      'upload_file',
      'delete_file',
      'create_calendar_event',
      'update_calendar_event',
      'create_course',
      'update_course',
      'create_new_quiz',
      'update_new_quiz',
      'delete_new_quiz',
      'create_new_quiz_item',
      'update_new_quiz_item',
      'delete_new_quiz_item',
      'create_content_export',
      'create_content_migration',
      'update_content_migration',
      'create_grading_standard',
      'apply_grading_standard_to_course',
      'set_student_quiz_accommodation',
      'set_student_new_quiz_accommodation',
      'create_assignment_override',
      'create_assignment_group',
      'update_assignment_group',
      'set_student_assignment_dates',
      'create_appointment_group',
      'update_appointment_group',
      'delete_appointment_group',
    ])
    const tools = getAllTools(buildFullMockCanvas())
    for (const tool of tools) {
      if (!writeToolNames.has(tool.name)) {
        expect(tool.annotations.readOnlyHint).toBe(true)
      }
    }
  })
})

describe('registerAllTools', () => {
  it('is a function exported from tools module', () => {
    expect(typeof registerAllTools).toBe('function')
  })

  it('registers tools on the MCP server', () => {
    const server = new McpServer({ name: 'test', version: '1.0.0' })
    expect(() => registerAllTools(server, buildFullMockCanvas())).not.toThrow()
  })
})

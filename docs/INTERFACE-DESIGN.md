# EOSP Interface Design Specification

Status: approved design baseline; implementation not started by this document.
Version: 1.0
Audience: frontend contributors, backend integrators, content authors.

## 1. Product direction

EOSP is a structured cybersecurity learning platform covering VAPT, Enterprise Offensive Security, Red Team Operations, and AI & LLM Security. The interface must feel like a credible enterprise learning product with a restrained cybersecurity identity—not a game dashboard or a terminal simulator.

Approved choices:
- Style: hybrid enterprise SaaS + cybersecurity visual identity.
- Accent: blue.
- Navigation: hybrid sidebar + contextual top bar.
- Density: balanced.
- Theme: dark-first, with contrast and readability taking priority.
- Typography: Inter for UI/body; Space Grotesk may be retained for selected display headings if consistent.
- Layout: responsive desktop, tablet, and mobile.

## 2. Visual system

### Color tokens

| Token | Value | Use |
|---|---|---|
| canvas | #080D16 | application background |
| surface | #101827 | sidebar and primary panels |
| surface-raised | #162235 | cards, menus, elevated panels |
| surface-soft | #1B2A40 | hover and selected surfaces |
| border | #293B53 | dividers and panel outlines |
| text-primary | #F3F7FC | headings and primary content |
| text-secondary | #B4C2D4 | body copy |
| text-muted | #8293A9 | helper text and metadata |
| accent | #3B82F6 | primary actions and active navigation |
| accent-strong | #2563EB | hover/pressed primary actions |
| accent-soft | #142E55 | selected backgrounds and focus surfaces |
| success | #35B889 | completed/healthy states |
| warning | #E7A94B | pending/review states |
| danger | #E16B78 | errors and destructive actions |

Blue is the single primary accent. Semantic colors are reserved for status and feedback; do not use them as competing brand accents. Never communicate status by color alone.

### Typography and spacing
- Body/UI: Inter, system sans-serif fallback.
- Display headings: Space Grotesk where already used; avoid mixing multiple display styles.
- Base body size: 14–16 px; helper text must remain comfortably readable.
- Balanced spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48 px.
- Standard card radius: 12–16 px; controls: 8–10 px.
- Use restrained shadows; separate surfaces primarily through tone and border.
- Keep content width readable; long lesson text should not span the full viewport.

## 3. Application shell and navigation

### Desktop
- Fixed/collapsible left sidebar with EOSP identity, role-aware navigation groups, active state, and collapse control.
- Top bar spans the content area and contains breadcrumbs/page context, global search entry point, notifications, help, and account menu.
- Main content has a consistent page header, optional actions, and a responsive content grid.
- Sidebar and top bar remain visually quiet; the page's primary task receives the strongest hierarchy.

### Tablet
- Sidebar collapses to an icon rail or drawer according to available width.
- Top bar retains page title/context and account actions.
- Cards move from multi-column to two-column layouts.

### Mobile
- Sidebar becomes an accessible slide-over drawer.
- Top bar exposes menu, page title, and profile/notification access.
- Single-column content; tables become stacked rows or horizontally scrollable regions with clear labels.
- No essential action may depend on hover.

### Navigation groups

Shared:
- Overview
- Learning paths
- Modules
- Assignments
- Bookmarks
- Learning history
- Resources
- Help and account settings

Learner:
- My learning
- Assessments
- Progress
- Portfolio

Instructor:
- Instructor overview
- Assigned learners
- Assignment review
- Content proposals

Administrator:
- Admin overview
- User management
- Content governance
- Audit logs
- Platform settings (only when implemented and authorized)

Navigation items must be filtered by the signed-in role, but backend authorization remains authoritative.

## 4. Screen inventory and page intent

### Public and account
1. Landing page: clear EOSP value proposition, four learning domains, learning journey, trust/safety statement, sign-in and registration actions.
2. Sign in: focused form, password visibility control, validation, loading and error states.
3. Registration: learner-first account creation, clear password guidance, accessible validation.
4. Access denied / unavailable: explain the state and provide a safe route back.

### Learner workspace
1. Dashboard: welcome/context, continue-learning action, learning progress, domain cards, upcoming assignments, recent activity, bookmarks shortcut.
2. Learning paths: four domain cards, sequence and prerequisites, module counts and progress.
3. Module detail: objectives, prerequisites, lessons, estimated effort where supplied, assessment availability and completion state.
4. Lesson reader: readable article column, section navigation, learning objectives, key concepts, safe lab boundary notices, bookmark action, previous/next lesson.
5. Lab catalogue/detail: lab purpose, prerequisites, scope, safety rules, expected learning evidence and report criteria. Launch controls remain disabled until isolated infrastructure and server-side authorization are available.
6. Assessments: one question at a time or grouped questions with clear progress, accessible choices, submission confirmation, server-graded result and explanation.
7. Assignments: task brief, due date if supplied, submission state, submission form and instructor feedback.
8. Bookmarks: saved lessons/modules with quick resume.
9. Progress: domain/module completion, learning history and recent milestones.
10. Portfolio: learner-owned completed work summaries and report artifacts; no exposure of private submissions by default.
11. Resources: curated learning references, downloadable material metadata and support information.
12. Settings: profile, account preferences and session-related information supported by the API.

### Instructor workspace
1. Overview: assigned learner summary, submissions needing review, recent review activity.
2. Learner list/detail: only assigned or otherwise authorized learners; progress and relevant submissions.
3. Assignment review: submission content, rubric, feedback field, decision controls, confirmation and audit-visible outcome.
4. Content proposals: proposal list, status, reviewer feedback and submission form. Approval is a governance decision, not automatic publication.

### Administrator workspace
1. Overview: platform metrics and operational summaries.
2. User management: searchable/paginated user list, role and active status, safe confirmation for privileged changes.
3. Content governance: proposal queue, proposal detail, approve/reject/request-changes actions with reviewer notes.
4. Audit logs: filterable, read-only event timeline with actor, action, target and timestamp.
5. Settings: placeholders only until corresponding backend capability exists; never present nonfunctional controls as live.

## 5. Shared component inventory

- AppShell, Sidebar, MobileNavigation, TopBar, Breadcrumbs
- PageHeader, SectionHeader, ContentContainer
- StatCard, DomainCard, ModuleCard, LessonRow, ActivityItem
- StatusBadge, ProgressBar, EmptyState, ErrorState, LoadingSkeleton
- DataTable, FilterBar, Pagination
- FormField, TextInput, Select, TextArea, Checkbox, RadioGroup
- PrimaryButton, SecondaryButton, IconButton, ConfirmationDialog
- Toast/InlineAlert, Tabs, DropdownMenu, Tooltip
- LessonContent, AssessmentQuestion, AssignmentSubmissionPanel
- ReviewPanel, AuditEventRow

Components must have typed props, keyboard support, visible focus states, and consistent disabled/loading behavior.

## 6. Interaction rules

- One clear primary action per page section.
- Destructive or privileged actions require confirmation and a clear consequence statement.
- Preserve form input when recoverable validation errors occur.
- Use inline validation for field errors and page-level alerts for request failures.
- Provide loading, empty, error, success, and permission-denied states for every data-driven page.
- Avoid fake metrics, fabricated activity, and placeholder actions that look operational.
- Search, filtering, sorting and pagination must announce result changes to assistive technology.
- Keep motion subtle and respect reduced-motion preferences.

## 7. Accessibility and responsive quality

Target WCAG 2.2 AA:
- Semantic landmarks and heading order.
- Keyboard-operable navigation, dialogs, menus, forms and tables.
- Visible focus indicators with sufficient contrast.
- Labels and useful error associations for all controls.
- Screen-reader announcements for asynchronous status changes.
- No color-only status communication.
- Touch targets sized for mobile use.
- Reflow at narrow widths without loss of essential content.

## 8. Security and trust boundaries

- UI visibility is not authorization; the API must enforce every protected operation.
- Do not store access tokens in localStorage. Follow the agreed secure session/token architecture.
- Never expose secrets or server-only environment variables in the browser bundle.
- Render user-provided text safely; do not treat content as executable markup.
- Do not provide public-system attack workflows. Lab experiences are educational and remain limited to explicitly authorized, isolated environments.
- Lab launch is unavailable until isolation, authorization, logging and teardown controls are implemented and reviewed.

## 9. Frontend implementation sequence (after design approval)

1. Align tokens and typography with this specification.
2. Build the responsive AppShell and shared primitives.
3. Implement public/auth and learner shell.
4. Implement learner pages using existing API capabilities and honest empty states.
5. Implement instructor and admin pages using existing authorized API capabilities.
6. Add accessibility, responsive and interaction tests.
7. Run lint, type-check and production build; verify API integration before describing any page as complete.

## 10. Definition of design completion

The design is considered ready for implementation when:
- All role-based page layouts and navigation are represented.
- Shared tokens and component behaviors are documented.
- Loading, empty, error, permission and mobile states are specified.
- Frontend routes are mapped to existing API capabilities or explicitly marked as future/unavailable.
- No new backend feature is assumed by the design.

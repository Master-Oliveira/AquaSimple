---

description: "Task list for Apartment Hot Water Cost Allocation feature"
---

# Tasks: Apartment Hot Water Cost Allocation

**Input**: Design documents from `/specs/001-apartment-water-cost-split/`
**Prerequisites**: plan.md (required), spec.md (user stories), research.md, data-model.md, contracts/openapi.yaml

**Tests**: Test-first is REQUIRED (Constitution Principle II). Write failing tests before implementation. Include contract, unit, integration tests per story. Performance smoke tests required if story affects core operations.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure & Quality Baseline)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create base directory structure (backend/src/{models,services,api,db}, frontend/src/{components,pages,services,styles}, tests folders)
- [ ] T002 Initialize package.json with backend + frontend workspaces (monorepo or single project)
- [ ] T003 Initialize TypeScript configs (root tsconfig.json + frontend tsconfig)
- [ ] T004 [P] Add Vite config file at frontend/vite.config.ts
- [ ] T005 [P] Add ESLint + Prettier config files (.eslintrc.cjs, .prettierrc) at root
- [ ] T006 [P] Add basic README.md with feature summary at root
- [ ] T007 Install dependencies: react, react-dom, vite, better-sqlite3, express, zod, nodemailer, bcrypt, csv-stringify, dev: vitest, supertest, c8
- [ ] T008 Configure scripts in package.json (dev, build, test, coverage)
- [ ] T009 Create design tokens file frontend/src/styles/tokens.css (colors, spacing, typography)
- [ ] T010 [P] Create global stylesheet frontend/src/styles/global.css
- [ ] T011 Set up SQLite database file path config backend/src/db/connection.ts
- [ ] T012 Create initial migration script backend/src/db/migrations/001_init.sql
- [ ] T013 [P] Document migration run command in docs/quickstart.md update
- [ ] T014 Set up basic Express server backend/src/api/server.ts
- [ ] T015 [P] Add health endpoint backend/src/api/health.ts
- [ ] T016 Configure nodemailer transport backend/src/services/email/transport.ts
- [ ] T017 [P] Add Zod validation schema file backend/src/models/schemas.ts
- [ ] T018 Add bcrypt password hashing utility backend/src/services/security/password.ts
- [ ] T019 [P] Add basic .gitignore including node_modules, sqlite db file
- [ ] T020 Add performance baseline placeholder tests/performance/baseline.json

---

## Phase 2: Foundational (Blocking Prerequisites & Test Scaffolds)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T021 Implement TrimesterRecord migration backend/src/db/migrations/002_trimester.sql
- [ ] T022 [P] Implement Apartment migration backend/src/db/migrations/003_apartment.sql
- [ ] T023 [P] Implement MeterReading migration backend/src/db/migrations/004_meter_reading.sql
- [ ] T024 Implement AllocationSnapshot & AllocationEntry migrations backend/src/db/migrations/005_allocation.sql
- [ ] T025 Implement NotificationLog & AuditEvent migrations backend/src/db/migrations/006_logs.sql
- [ ] T026 [P] Create model types backend/src/models/types.ts
- [ ] T027 [P] Create data access layer for trimester backend/src/services/trimester/trimester.repo.ts
- [ ] T028 Create data access layer for meter readings backend/src/services/meter/meter.repo.ts
- [ ] T029 [P] Create data access layer for allocations backend/src/services/allocation/allocation.repo.ts
- [ ] T030 Create data access layer for notifications backend/src/services/notification/notification.repo.ts
- [ ] T031 [P] Create audit logging service backend/src/services/audit/audit.service.ts
- [ ] T032 Implement auth user table migration backend/src/db/migrations/007_user.sql
- [ ] T033 [P] Implement user model & repository backend/src/services/user/user.repo.ts
- [ ] T034 Implement auth middleware backend/src/api/middleware/auth.ts
- [ ] T035 [P] Create role-based access check utility backend/src/services/security/roles.ts
- [ ] T036 Create validation utilities backend/src/services/validation/validators.ts
- [ ] T037 [P] Draft failing contract test for trimester CRUD tests/contract/trimester-api.spec.ts
- [ ] T038 [P] Draft failing contract test for allocation run tests/contract/allocation-api.spec.ts
- [ ] T039 Draft failing unit test for allocation math tests/unit/allocation.spec.ts
- [ ] T040 [P] Draft failing unit test for rounding reconciliation tests/unit/rounding.spec.ts
- [ ] T041 Draft failing integration test for full flow tests/integration/allocate-flow.spec.ts
- [ ] T042 [P] Draft failing unit test for email transport tests/unit/email-transport.spec.ts
- [ ] T043 Draft failing unit test for auth password hashing tests/unit/password.spec.ts
- [ ] T044 Create performance smoke test draft tests/performance/allocation-benchmark.spec.ts
- [ ] T045 [P] Update quickstart.md with test invocation instructions
- [ ] T046 Ensure all failing tests executed produce expected failures (CI dry run)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Record Trimester Utility Costs & Meters (Priority: P1) 🎯 MVP

**Goal**: Allow manager to record trimester costs and meter readings for all apartments.
**Independent Test**: Run contract + unit tests showing trimester creation, meter reading completeness validation, and edit operations pass.

### Tests for User Story 1 (REQUIRED) ⚠️ Write these before implementation

- [ ] T047 [P] [US1] Implement trimester API contract test (make pass) tests/contract/trimester-api.spec.ts
- [ ] T048 [P] [US1] Implement meter readings completeness test tests/unit/meter-completeness.spec.ts
- [ ] T049 [US1] Implement integration test steps for data collection tests/integration/allocate-flow.spec.ts

### Implementation for User Story 1

- [ ] T050 [P] [US1] Implement TrimesterService backend/src/services/trimester/trimester.service.ts
- [ ] T051 [P] [US1] Implement MeterService backend/src/services/meter/meter.service.ts
- [ ] T052 [US1] Implement trimester routes backend/src/api/routes/trimester.routes.ts
- [ ] T053 [US1] Implement meter routes backend/src/api/routes/meter.routes.ts
- [ ] T054 [P] [US1] Implement Zod schemas for trimester & meter backend/src/models/schemas.ts
- [ ] T055 [US1] Implement frontend trimester form component frontend/src/components/TrimesterForm.tsx
- [ ] T056 [US1] Implement frontend meter readings table component frontend/src/components/MeterReadingsTable.tsx
- [ ] T057 [US1] Implement frontend TrimesterEntryPage frontend/src/pages/TrimesterEntryPage.tsx
- [ ] T058 [P] [US1] Implement API client methods (create trimester, submit meters) frontend/src/services/apiClient.ts
- [ ] T059 [US1] Add audit event emission for trimester creation & meter edit backend/src/services/audit/audit.service.ts
- [ ] T060 [US1] Add validation error formatting utility backend/src/services/validation/validators.ts
- [ ] T061 [US1] Update allocation flow integration test to pass for data collection tests/integration/allocate-flow.spec.ts

**Checkpoint**: User Story 1 functional & testable independently (MVP)

---

## Phase 4: User Story 2 - Calculate Allocation Percentages & Costs (Priority: P2)

**Goal**: Compute allocation percentages and proportional cost distribution.
**Independent Test**: Allocation contract & unit tests produce correct percentages and reconciled totals; integration flow includes allocation step.

### Tests for User Story 2 (REQUIRED if story adds logic) ⚠️

- [ ] T062 [P] [US2] Implement allocation API contract test tests/contract/allocation-api.spec.ts
- [ ] T063 [P] [US2] Implement allocation math unit tests (zero meters, rounding) tests/unit/allocation.spec.ts
- [ ] T064 [US2] Implement integration test extension for allocation tests/integration/allocate-flow.spec.ts
- [ ] T065 [P] [US2] Implement performance smoke test allocation-benchmark tests/performance/allocation-benchmark.spec.ts

### Implementation for User Story 2

- [ ] T066 [P] [US2] Implement AllocationService backend/src/services/allocation/allocation.service.ts
- [ ] T067 [US2] Implement allocation route backend/src/api/routes/allocation.routes.ts
- [ ] T068 [P] [US2] Implement reconciliation & rounding util backend/src/services/allocation/rounding.ts
- [ ] T069 [US2] Update frontend AllocationResultsPage frontend/src/pages/AllocationResultsPage.tsx
- [ ] T070 [P] [US2] Implement allocation results table component frontend/src/components/AllocationResultsTable.tsx
- [ ] T071 [US2] Implement API client method for allocation trigger frontend/src/services/apiClient.ts
- [ ] T072 [US2] Add audit event emission for allocation run backend/src/services/audit/audit.service.ts
- [ ] T073 [US2] Update integration flow test with verification of reconciliation tests/integration/allocate-flow.spec.ts

**Checkpoint**: User Stories 1 AND 2 independently functional

---

## Phase 5: User Story 3 - Generate & Distribute Apartment Cost Pages (Priority: P3)

**Goal**: Generate per-apartment summary pages and send notifications.
**Independent Test**: Page generation + notification send tests pass with mocked email transport.

### Tests for User Story 3 (REQUIRED if story adds logic) ⚠️

- [ ] T074 [P] [US3] Implement email transport unit test tests/unit/email-transport.spec.ts
- [ ] T075 [P] [US3] Implement notification API contract test tests/contract/notification-api.spec.ts
- [ ] T076 [US3] Implement integration test extension for notifications tests/integration/allocate-flow.spec.ts

### Implementation for User Story 3

- [ ] T077 [P] [US3] Implement EmailService backend/src/services/email/email.service.ts
- [ ] T078 [US3] Implement notification route backend/src/api/routes/notification.routes.ts
- [ ] T079 [P] [US3] Implement HTML template for PDF export backend/src/services/email/templates/allocation.html
- [ ] T080 [US3] Implement export route backend/src/api/routes/export.routes.ts
- [ ] T081 [US3] Implement frontend summary page component frontend/src/components/ApartmentSummaryPage.tsx
- [ ] T082 [P] [US3] Implement API client methods (send notifications, export) frontend/src/services/apiClient.ts
- [ ] T083 [US3] Add audit event emission for notifications backend/src/services/audit/audit.service.ts
- [ ] T084 [US3] Update integration flow test for notification verification tests/integration/allocate-flow.spec.ts

**Checkpoint**: User Story 3 functional & independently testable

---

## Phase 6: User Story 4 - Audit & History Review (Priority: P4)

**Goal**: Provide audit log and allocation history navigation.
**Independent Test**: Audit/history tests retrieve expected entries and versions.

### Tests for User Story 4 (REQUIRED if story adds logic) ⚠️

- [ ] T085 [P] [US4] Implement audit service unit test tests/unit/audit.service.spec.ts
- [ ] T086 [P] [US4] Implement allocation history API contract test tests/contract/history-api.spec.ts
- [ ] T087 [US4] Implement integration test extension for audit/history tests/integration/allocate-flow.spec.ts

### Implementation for User Story 4

- [ ] T088 [P] [US4] Implement History retrieval route backend/src/api/routes/history.routes.ts
- [ ] T089 [US4] Implement audit listing route backend/src/api/routes/audit.routes.ts
- [ ] T090 [P] [US4] Implement AuditService backend/src/services/audit/audit.service.ts (extend existing)
- [ ] T091 [US4] Implement frontend audit history component frontend/src/components/AuditHistoryTable.tsx
- [ ] T092 [US4] Implement frontend history versions component frontend/src/components/AllocationHistoryVersions.tsx
- [ ] T093 [P] [US4] Implement API client methods (audit, history) frontend/src/services/apiClient.ts
- [ ] T094 [US4] Update integration flow test with history verification tests/integration/allocate-flow.spec.ts

**Checkpoint**: All user stories independently functional

---

## Phase 4: Modern Visual Design System (Priority: UX Enhancement)

**Goal**: Implement modern, responsive visual design system with comprehensive component library.
**Independent Test**: Visual components render correctly with proper styling, interactions, and accessibility.

### Tests for Visual Design System (REQUIRED) ⚠️

- [x] T105 [P] [VDS] Implement form styling tests tests/visual/form-styling.test.tsx (21 passing tests)
- [x] T106 [P] [VDS] Implement loading states tests tests/visual/loading-states.test.tsx (36 passing tests)
- [x] T107 [VDS] Implement data table tests tests/visual/data-table.test.tsx (comprehensive test suite)

### Implementation for Visual Design System

- [x] T108 [P] [VDS] Create enhanced form styling system frontend/src/styles/components/form.css
- [x] T109 [P] [VDS] Implement floating label components frontend/src/components/common.tsx
- [x] T110 [VDS] Create form validation visual feedback frontend/src/styles/components/form.css
- [x] T111 [P] [VDS] Implement loading components system frontend/src/components/LoadingComponents.tsx
- [x] T112 [VDS] Create skeleton screens and shimmer effects frontend/src/styles/components/loading.css
- [x] T113 [P] [VDS] Implement progress indicators and spinners frontend/src/components/LoadingComponents.tsx
- [x] T114 [VDS] Create comprehensive data table component frontend/src/components/DataTable.tsx
- [x] T115 [P] [VDS] Implement table filtering and sorting frontend/src/components/DataTable.tsx
- [x] T116 [VDS] Create responsive table layouts frontend/src/styles/components/table.css
- [ ] T117 [P] [VDS] Implement WCAG compliance validation tests/visual/accessibility.test.tsx
- [ ] T118 [VDS] Create component documentation frontend/src/components/README.md
- [ ] T119 [P] [VDS] Implement dark mode support frontend/src/styles/themes/dark.css
- [ ] T120 [VDS] Create visual regression tests tests/visual/screenshots/

**Checkpoint**: Modern Visual Design System complete with comprehensive component library

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T095 [P] Documentation updates in docs/ (extend quickstart, add migration notes template)
- [ ] T096 Code cleanup and refactoring (reduce function complexity >10) backend/src/services/*
- [ ] T097 Performance optimization across all stories (profiling & adjust queries) backend/src/services/allocation/allocation.service.ts
- [ ] T098 [P] Additional unit tests (edge cases: all zero meters, large apartment set) tests/unit/allocation-edge.spec.ts
- [ ] T099 Security hardening (rate limiting, input sanitization) backend/src/api/middleware/security.ts
- [ ] T100 Run quickstart.md validation (follow steps and ensure success) docs/quickstart.md
- [ ] T101 Accessibility & UX consistency audit frontend/src/components/*
- [ ] T102 Complexity reduction refactors (review >10 complexity) backend/src/services/*
- [ ] T103 Establish baseline performance JSON update tests/performance/baseline.json
- [ ] T104 [P] Add migration notes file docs/migration-notes.md

---

## Dependencies & Execution Order

### Phase Dependencies
- Setup (Phase 1) → Foundational (Phase 2) → User Stories (3–6) → Polish
- User stories can begin only after Foundational completed.

### User Story Dependencies
- US1 must complete before US2 (allocation depends on data collection).
- US2 must complete before US3 (notifications need allocation results).
- US3 independent of US4 (audit/history can start after any allocations exist but scheduled after). 

### Within Each User Story
- Tests MUST be implemented and fail first (contract/unit).
- Services depend on repositories/models.
- Routes depend on services & schemas.
- Frontend components depend on API client methods & design tokens.

### Parallel Opportunities
- Marked [P] tasks across different files (e.g., migrations, repositories, unit tests) can run simultaneously after dependencies available.
- In User Story phases, model/service implementations in distinct files parallelize.

## Parallel Example: User Story 2
```
Task: T062 Implement allocation API contract test
Task: T063 Implement allocation math unit tests
Task: T065 Implement performance smoke test
```

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup + Foundational phases.
2. Implement User Story 1 tasks through T061.
3. Validate tests pass (trimester create, meter completeness).
4. Deploy local MVP for data entry.

### Incremental Delivery
- Add US2 (allocation) → value delivered: cost distribution.
- Add US3 (notifications) → value delivered: communication of results.
- Add US4 (audit/history) → value delivered: transparency & compliance.

### Parallel Team Strategy
- After Foundational, separate developers handle US1 & US2 partially (limited due to dependency chain; US2 waits for US1 data model finalization). Additional team members can start building notification infrastructure stub while waiting for allocation service.

## Notes
- Performance baseline tasks (T020, T065, T103) ensure Principle IV compliance.
- Audit and security tasks enforce governance & versioning readiness.
- Each task includes explicit file path for clarity.

---
description: "Task list template for feature implementation"
---

# Tasks: Modern Responsive UI

**Input**: Design documents from `/specs/002-modern-responsive-ui/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Test-first is REQUIRED (Constitution Principle II). Write failing tests before implementation. Include contract, unit, integration tests per story. Performance smoke tests required if story affects core operations.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`
- Primary focus on `frontend/src/styles/` and `frontend/src/components/`
- Tests in `frontend/src/test/` and `tests/e2e/`

## Phase 1: Setup (Shared Infrastructure & Quality Baseline)

**Purpose**: Project initialization and design system foundation

- [x] T001 Install @axe-core/react dependency for accessibility testing in frontend/package.json
- [x] T002 [P] Create design system foundation in frontend/src/styles/design-system.css
- [x] T003 [P] Create responsive utilities in frontend/src/styles/responsive.css
- [x] T004 [P] Create component styles directory in frontend/src/styles/components/
- [x] T005 [P] Configure CSS imports in frontend/src/styles/index.css

---

## Phase 2: Foundational (Blocking Prerequisites & Test Scaffolds)

**Purpose**: Core design system and testing infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create base button component styles in frontend/src/styles/components/button.css
- [x] T007 Create base form component styles in frontend/src/styles/components/form.css
- [x] T008 Create base card component styles in frontend/src/styles/components/card.css
- [x] T009 Create base table component styles in frontend/src/styles/components/table.css
- [x] T010 Create navigation component styles in frontend/src/styles/components/navigation.css
- [x] T011 Create modal component styles in frontend/src/styles/components/modal.css
- [x] T012 Update global styles to use design tokens in frontend/src/styles/index.css
- [x] T013 Create component style imports in frontend/src/styles/index.css
- [x] T014 Test basic responsive functionality with ResponsiveTest component
- [x] T015 Create accessibility testing setup in frontend/src/test/accessibility.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Mobile-First Responsive Experience (Priority: P1) 🎯 MVP

**Goal**: Implement responsive breakpoints and touch-friendly interface that works seamlessly across mobile, tablet, and desktop devices

**Independent Test**: Load application at 320px, 768px, and 1024px+ widths. Verify no horizontal scrolling, touch targets ≥44px on mobile, content adapts appropriately.

### Tests for User Story 1 (REQUIRED) ⚠️ Write these before implementation

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T016 [P] [US1] Create responsive behavior test suite in frontend/src/test/responsive/responsive-behavior.test.tsx
- [ ] T017 [P] [US1] Create breakpoint testing utilities in frontend/src/test/responsive/breakpoint-testing.test.tsx
- [ ] T018 [P] [US1] Create touch target testing in frontend/src/test/responsive/touch-targets.test.tsx
- [ ] T019 [US1] Create viewport integration test in tests/e2e/responsive-flows.spec.ts

### Implementation for User Story 1

- [ ] T020 [P] [US1] Update App.tsx layout with responsive container classes in frontend/src/App.tsx
- [ ] T021 [P] [US1] Add responsive layout styles to frontend/src/styles/App.css
- [ ] T022 [US1] Update ApartmentForm component with responsive grid layout in frontend/src/components/ApartmentForm.tsx
- [ ] T023 [US1] Update ApartmentList component with responsive table/card switching in frontend/src/components/ApartmentList.tsx
- [ ] T024 [US1] Update TrimesterForm component with responsive form layout in frontend/src/components/TrimesterForm.tsx
- [ ] T025 [US1] Update TrimesterList component with responsive table/card switching in frontend/src/components/TrimesterList.tsx
- [ ] T026 [US1] Update MeterReadingEntry component with responsive form layout in frontend/src/components/MeterReadingEntry.tsx
- [ ] T027 [US1] Add responsive visibility utilities (desktop-only, mobile-only classes) in frontend/src/styles/responsive.css
- [ ] T028 [US1] Ensure all interactive elements meet touch target requirements across breakpoints

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Modern Visual Design System (Priority: P2)

**Goal**: Apply contemporary visual design with consistent typography, spacing, colors, and micro-interactions

**Independent Test**: Compare visual elements against design system contract. Verify typography hierarchy, consistent spacing, hover/focus states, and accessibility contrast ratios.

### Tests for User Story 2 (REQUIRED) ⚠️

- [ ] T029 [P] [US2] Create visual consistency test suite in frontend/src/test/visual/design-system.test.tsx
- [ ] T030 [P] [US2] Create typography testing in frontend/src/test/visual/typography.test.tsx
- [ ] T031 [P] [US2] Create color contrast testing in frontend/src/test/accessibility/color-contrast.test.tsx
- [ ] T032 [US2] Create interaction states testing in frontend/src/test/visual/interactions.test.tsx

### Implementation for User Story 2

- [ ] T033 [P] [US2] Implement modern typography scale in frontend/src/styles/design-system.css
- [ ] T034 [P] [US2] Implement comprehensive color palette with semantic tokens in frontend/src/styles/design-system.css
- [ ] T035 [P] [US2] Add micro-interactions (hover, focus, active states) to button styles in frontend/src/styles/components/button.css
- [ ] T036 [P] [US2] Add micro-interactions to form input styles in frontend/src/styles/components/form.css
- [ ] T037 [P] [US2] Implement modern card styling with shadows and borders in frontend/src/styles/components/card.css
- [ ] T038 [US2] Update all React components to use new design system classes and semantic HTML
- [ ] T039 [US2] Add loading states and skeleton screens in frontend/src/components/common.tsx
- [ ] T040 [US2] Implement skeleton screen styles in frontend/src/styles/components/skeleton.css
- [ ] T041 [US2] Add consistent spacing and whitespace throughout all components
- [ ] T042 [US2] Ensure WCAG 2.1 AA color contrast compliance across all color combinations

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Enhanced Data Visualization (Priority: P3)

**Goal**: Improve data presentation with modern visualization patterns including status indicators, improved tables, and summary displays

**Independent Test**: Present complex trimester data and measure information findability. Verify status badges, table readability, and mobile card layouts function correctly.

### Tests for User Story 3 (REQUIRED) ⚠️

- [ ] T043 [P] [US3] Create data visualization test suite in frontend/src/test/visual/data-visualization.test.tsx
- [ ] T044 [P] [US3] Create status indicator testing in frontend/src/test/visual/status-badges.test.tsx
- [ ] T045 [P] [US3] Create table responsive behavior testing in frontend/src/test/responsive/table-layouts.test.tsx
- [ ] T046 [US3] Create mobile card layout testing in frontend/src/test/responsive/card-layouts.test.tsx

### Implementation for User Story 3

- [ ] T047 [P] [US3] Create modern status badge components in frontend/src/components/common.tsx
- [ ] T048 [P] [US3] Implement status badge styles in frontend/src/styles/components/badge.css
- [ ] T049 [P] [US3] Create progress indicator components in frontend/src/components/common.tsx
- [ ] T050 [P] [US3] Implement progress indicator styles in frontend/src/styles/components/progress.css
- [ ] T051 [US3] Update TrimesterList with enhanced status visualization and summary cards
- [ ] T052 [US3] Update ApartmentList with improved data presentation and alternating row styles
- [ ] T053 [US3] Implement responsive table-to-card transformation logic in all list components
- [ ] T054 [US3] Add summary dashboard cards for key metrics display
- [ ] T055 [US3] Implement horizontal scroll with sticky headers for complex tables on mobile
- [ ] T056 [US3] Add data loading states with skeleton screens for all data-heavy components

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final optimizations and quality assurance across all stories

- [ ] T057 [P] Create comprehensive accessibility test suite in frontend/src/test/accessibility/
- [ ] T058 [P] Create keyboard navigation testing in frontend/src/test/accessibility/keyboard-navigation.test.tsx
- [ ] T059 [P] Create screen reader compatibility testing in frontend/src/test/accessibility/screen-reader.test.tsx
- [ ] T060 [P] Implement performance optimization (CSS containment, critical CSS) in frontend/src/styles/
- [ ] T061 [P] Create end-to-end accessibility flows in tests/e2e/accessibility-flows.spec.ts
- [ ] T062 [P] Create cross-browser compatibility testing suite in tests/e2e/cross-browser.spec.ts
- [ ] T063 Performance baseline measurement and regression testing setup
- [ ] T064 [P] Documentation updates in specs/002-modern-responsive-ui/quickstart.md
- [ ] T065 Visual regression testing setup with snapshot comparisons
- [ ] T066 [P] Final code cleanup and CSS optimization
- [ ] T067 [P] Accessibility audit with automated and manual testing
- [ ] T068 [P] Performance audit with Lighthouse and Core Web Vitals
- [ ] T069 Run complete quickstart.md validation across all breakpoints

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Independent but benefits from US1 responsive foundation
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Independent but uses components enhanced in US1/US2

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Foundation styles before component updates
- Component updates before integration
- Core functionality before edge cases
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Style files within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Create responsive behavior test suite in frontend/src/test/responsive/responsive-behavior.test.tsx"
Task: "Create breakpoint testing utilities in frontend/src/test/responsive/breakpoint-testing.test.tsx"
Task: "Create touch target testing in frontend/src/test/responsive/touch-targets.test.tsx"

# Launch all component updates for User Story 1 together:
Task: "Update App.tsx layout with responsive container classes in frontend/src/App.tsx"
Task: "Add responsive layout styles to frontend/src/styles/App.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Mobile-First Responsive Experience)
4. **STOP and VALIDATE**: Test responsive behavior at all breakpoints independently
5. Deploy/demo responsive functionality

### Incremental Delivery

1. Complete Setup + Foundational → Design system foundation ready
2. Add User Story 1 → Test responsive behavior independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test visual design system independently → Deploy/Demo
4. Add User Story 3 → Test data visualization independently → Deploy/Demo
5. Each story adds visual and UX value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Responsive Layout)
   - Developer B: User Story 2 (Visual Design System)
   - Developer C: User Story 3 (Data Visualization)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Test at all breakpoints (320px, 768px, 1024px, 1440px+) after each story
- Focus on CSS and React component updates - no backend changes needed
- Maintain existing functionality while enhancing visual presentation
- Stop at any checkpoint to validate story independently
- Ensure WCAG 2.1 AA compliance throughout implementation
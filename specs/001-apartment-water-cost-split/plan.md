# Implementation Plan: Apartment Hot Water Cost Allocation

**Branch**: `001-apartment-water-cost-split` | **Date**: 2025-10-30 | **Spec**: ./spec.md
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Allocate shared hot water system gas + heater costs among apartments per trimester based on recorded water meter readings. Application captures trimester costs and meter readings, calculates proportional allocation, generates per-apartment summary pages (CSV + PDF), and distributes notifications via email. Design emphasizes minimal dependencies: React + Vite frontend with vanilla CSS/JS for UI, lightweight Node/TypeScript backend (if needed) or single-process Electron-like hybrid (to be clarified), storing metadata and records in local SQLite. Testing strategy: contract tests for allocation API, unit tests for calculation logic (rounding, zero meters), integration tests for end-to-end trimester lifecycle. Performance baseline: allocation for ≤ 200 apartments under 2s p95.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (Node 20+) & React 18 (frontend)  
**Primary Dependencies**: Vite (bundling), React, Minimal email send library (NEEDS CLARIFICATION: nodemailer vs API), SQLite (better-sqlite3 or prisma lightweight), PDF generation (NEEDS CLARIFICATION: pdf-lib vs print CSS)  
**Storage**: Local SQLite file (single database file; migrations via SQL scripts)  
**Testing**: Vitest for unit & integration, Playwright (NEEDS CLARIFICATION: adopt now or later) for UI flows, Istanbul coverage integration  
**Target Platform**: Web app served locally (intranet) or single host (NEEDS CLARIFICATION: purely local desktop vs hosted server)  
**Project Type**: Web (frontend + minimal backend service)  
**Performance Goals**: Allocation ≤ 2s p95 for 200 apartments; page generation ≤ 1s per PDF; UI interactions sub-100ms for form edits  
**Constraints**: Minimal external libs; offline-capable for data entry with local persistence; memory footprint < 300MB process; no image uploads  
**Scale/Scope**: Single building ≤ 200 apartments; active records ≤ 5 years * 3 trimesters ≈ 15 trimester records + history snapshots

NEEDS CLARIFICATION ITEMS (Phase 0):
1. Email send mechanism choice (nodemailer SMTP vs external API). 
2. PDF generation approach (pdf-lib programmatic vs browser print-to-PDF template). 
3. Deployment modality (local desktop app wrapper vs simple Node server + browser client). 
4. Adoption of Playwright now vs postpone until after MVP.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Assess planned feature against each principle and gate. MUST document any violation with justification in Complexity Tracking table.]

| Principle | Gate | Pass? | Notes / Violation Justification |
|-----------|------|-------|---------------------------------|
| I. Code Quality & Maintainability | Design keeps function complexity ≤10; introduces no unjustified new dependency | [x] | Dependencies limited: React, Vite, SQLite driver, email lib, PDF lib |
| II. Testing Discipline | Failing tests & acceptance scenarios drafted before implementation | [x] | Planned: tests/unit/allocation.spec.ts, tests/contract/trimester-api.spec.ts, tests/integration/allocate-flow.spec.ts |
| III. Consistent User Experience | UX flows use existing design tokens; error messages follow required pattern | [x] | Introduce minimal token set: colors, spacing, typography constants |
| IV. Performance & Resource Efficiency | Performance goals & constraints declared (latency/throughput/memory) | [x] | Baseline TBD – mark TODO(PERFORMANCE_BASELINE) after first run |
| V. Versioning & Change Safety | Public contract changes propose semantic version bump & migration notes | [x] | Initial version; future contract changes will include migration notes |

If any box remains unchecked, feature MUST NOT proceed past Phase 0 without explicit maintainer approval & recorded justification.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
backend/
  src/
    models/               # TypeScript data models & validation schemas
    services/             # AllocationService, TrimesterService, EmailService
    api/                  # Express/Vite dev server route handlers (REST)
    db/                   # SQLite migration scripts
  tests/
    unit/                 # allocation.spec.ts, rounding.spec.ts
    contract/             # trimester-api.spec.ts (CRUD), allocation-api.spec.ts
    integration/          # allocate-flow.spec.ts (end-to-end)
    performance/          # allocation-benchmark.spec.ts (smoke)

frontend/
  src/
    components/           # Form components, summary table
    pages/                # TrimesterEntryPage, AllocationResultsPage
    services/             # api client wrapper, formatting utils
    styles/               # design tokens & global.css
  tests/
    unit/                 # component logic tests
    integration/          # UI flow tests (later Playwright)

contracts/                # OpenAPI spec & schema fragments
scripts/                  # build/start scripts
docs/                     # quickstart, governance artifacts
```

**Structure Decision**: Adopt a two-folder web application structure (backend + frontend) to separate allocation logic and persistence (backend) from user interaction (frontend). This keeps complexity manageable and allows future substitution of UI without altering allocation services. Performance tests live under backend/tests/performance. PDF generation handled server-side for consistent formatting.

## Post-Design Constitution Re-evaluation

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality & Maintainability | Pass | Dependencies list unchanged; PDF via HTML avoids extra lib for now |
| II. Testing Discipline | Pass | Test file list confirmed; failing tests will precede code per plan |
| III. Consistent User Experience | Pass | Design tokens file to be created (colors, spacing, typography) before UI implementation |
| IV. Performance & Resource Efficiency | Pass (Baseline Pending) | TODO(PERFORMANCE_BASELINE) will be established after first allocation benchmark |
| V. Versioning & Change Safety | Pass | Initial feature, migration notes start with first contract change |

No violations requiring Complexity Tracking entries at this stage.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

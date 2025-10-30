# Research: Apartment Hot Water Cost Allocation

**Date**: 2025-10-30
**Feature**: ./spec.md

## Clarification Decisions

| Item | Decision | Rationale | Alternatives Considered |
|------|----------|-----------|--------------------------|
| Email Send Mechanism | Nodemailer SMTP (local config) | No external dependency; simple setup; works offline with local relay | External API (SendGrid) adds dependency & credentials; CLI send via system mail not cross-platform |
| PDF Generation | Browser print-to-PDF via server-rendered HTML template (fallback to pdf-lib if fidelity issues) | Fast initial delivery; reuse existing CSS; minimal code footprint | pdf-lib for full programmatic control increases dev time; Puppeteer heavier dependency |
| Deployment Modality | Node server + browser client (no desktop wrapper) | Simplest; avoids packaging complexity; accessible from LAN | Electron desktop adds packaging overhead; static-only lacks server for SQLite access |
| Playwright Adoption | Defer until after MVP (Phase 2) | Reduce initial scope; start with unit + contract + integration (server) tests | Immediate adoption adds tooling/setup overhead |

## Technology Choices

| Category | Choice | Reason |
|----------|--------|--------|
| Backend Framework | Minimal Express (Vite dev middleware) | Familiar, lightweight, fits REST needs |
| Database Layer | better-sqlite3 direct queries | Performance & simplicity; avoids heavy ORM overhead |
| Validation | Zod schemas | Type-safe runtime validation with minimal footprint |
| Email | Nodemailer | Offline friendly; supports local SMTP relay |
| PDF | HTML/CSS print | Leverages existing UI; quick iteration |
| Testing | Vitest + supertest (API) | Fast TS-friendly test runner; easy HTTP assertions |
| Coverage | c8/Istanbul integration | Standard coverage tooling |
| Performance Benchmark | custom Vitest benchmark script | Lightweight measurement for allocation speed |

## Allocation Logic Notes
- Use BigInt or decimal.js? Decision: standard JS number with careful rounding (two decimals) due to moderate scale (< 200 apartments).
- Rounding reconciliation: compute raw allocated values, round, compute diff, adjust largest allocation by residual.

## Security & Roles
- Two roles: manager (CRUD + allocate + send), viewer (read-only). Role enforcement via middleware.
- Password hashing with bcrypt (adds dependency; justified for security). Complexity justification: security requirement.

## Performance Baseline Plan
- First benchmark after allocation service implemented to establish TODO(PERFORMANCE_BASELINE) values.
- Store baseline JSON in `tests/performance/baseline.json`.

## Risks & Mitigations
| Risk | Mitigation |
|------|------------|
| Rounding drift | Reconciliation step + unit tests for edge rounding cases |
| Email delivery failure | Retry strategy (max 3) + logging to NotificationLog |
| Large PDF size | Optimize CSS, avoid heavy images (none used) |
| SQLite locking under concurrent writes | Serialize writes via service layer queue (if contention observed) |

## Open Performance Questions
- If allocation >2s at 200 apartments → consider switching to prepared statements & batched calculations.

## Conclusion
Research complete; all NEEDS CLARIFICATION items resolved. Proceed to Phase 1 design artifacts.

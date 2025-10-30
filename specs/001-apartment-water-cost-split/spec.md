# Feature Specification: Apartment Hot Water Cost Allocation

**Feature Branch**: `001-apartment-water-cost-split`  
**Created**: 2025-10-30  
**Status**: Draft  
**Input**: User description: "Build an application that can help me split the cost of the hot water system to all of the building apartments. We need a way to add the costs of gas and water by trimester, and to split between all apartments. To split the values we need to get the water meter from each apartment and calculate the percentage of total water consumed by each apartment, based on the total water consumption for the period. We also need a way to generate a page to send to each apartment email with the values for the period."

## User Scenarios & Testing *(mandatory - aligns with Constitution Principle II & III)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Record Trimester Utility Costs & Meters (Priority: P1)

Building manager records gas and water system costs for the trimester and inputs each apartment's water meter readings.

**Why this priority**: Foundational data required for allocation; without costs and meter readings no calculation or communication possible.

**Independent Test**: Verify that costs and all apartment meter readings can be entered, validated, saved, and listed for a trimester without performing allocation.

**Acceptance Scenarios**:

1. **Given** no existing record for trimester T, **When** manager submits gas cost, water heater cost, and meter readings for all apartments, **Then** system stores a new trimester record with status "data-collected".
2. **Given** an existing trimester record, **When** manager edits an apartment meter value, **Then** updated value is stored and audit log entry created.
3. **Given** submission with a missing apartment meter reading, **When** form is validated, **Then** system rejects save and lists missing apartment IDs.
4. **Given** duplicate trimester T already exists, **When** manager attempts to create another, **Then** system blocks creation and prompts to edit existing record.

---
### User Story 2 - Calculate Allocation Percentages & Costs (Priority: P2)

System computes each apartment's percentage of total water consumption and allocates proportional gas + water heater costs.

**Why this priority**: Enables cost distribution—the core business value; depends on data from Story 1.

**Independent Test**: Given recorded trimester data, run allocation function producing per-apartment percentage and cost breakdown with totals matching original trimester costs.

**Acceptance Scenarios**:

1. **Given** a trimester record with all apartment meter readings, **When** manager triggers allocation, **Then** each apartment receives a percentage = apartment_meter / sum_all, and allocated costs = percentage * (gas_cost + water_cost).
2. **Given** allocation has been run, **When** manager re-runs after editing a meter reading, **Then** percentages and costs are recalculated and previous allocation archived.
3. **Given** a trimester record with at least one zero meter reading, **When** allocation runs, **Then** zero-usage apartments receive 0% and 0 cost while percentages for others still sum to 100%.
4. **Given** floating point operations, **When** allocation completes, **Then** sum of allocated costs rounds to original total within ±0.01 currency units.

---
### User Story 3 - Generate & Distribute Apartment Cost Pages (Priority: P3)

System produces a per-apartment summary page (or email-ready HTML) detailing meter reading, percentage share, allocated costs, and total billing; manager sends to apartment contact emails.

**Why this priority**: Enables communication of results; required for transparency & payment collection.

**Independent Test**: Given an allocated trimester, generate a page for one apartment and verify content fields and formatting independently of other stories.

**Acceptance Scenarios**:

1. **Given** an allocated trimester, **When** manager selects apartment A and requests summary page, **Then** system generates page with apartment A details, allocation percentage, cost breakdown, and total.
2. **Given** apartment contact email stored, **When** manager triggers "Send All" for trimester, **Then** system queues or sends individualized pages to each email and reports success/failure counts.
3. **Given** invalid email for an apartment, **When** sending occurs, **Then** system logs failure and marks apartment as "notification-error" without blocking other sends.
4. **Given** a reallocation was performed after pages were generated, **When** manager regenerates pages, **Then** new pages reflect updated allocation and previous versions are archived.

---

### User Story 4 - Audit & History Review (Priority: P4)

Manager views history of allocations, seeing changes (meter edits, reallocations) for compliance and dispute resolution.

**Why this priority**: Supports transparency and corrections; not essential for initial billing cycle but valuable for trust.

**Independent Test**: Given prior edits and reallocations, list audit entries and verify chronological order and integrity.

**Acceptance Scenarios**:
1. **Given** multiple edits to a meter value, **When** audit history for trimester is viewed, **Then** all changes appear with timestamp, user, old/new values.
2. **Given** a reallocation occurred, **When** viewing allocation history, **Then** previous cost distribution snapshot is accessible.

---

### Edge Cases (Expand for exhaustive, deterministic testing)

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- Missing meter reading for an apartment when saving trimester data.
- Duplicate trimester (same year + trimester code) attempted.
- Zero consumption apartment included in allocation.
- Extremely small percentages causing rounding issues.
- Very large number of apartments (scalability test).
- Invalid or missing apartment email during distribution.
- Reallocation after distribution already sent.
- Gas or water cost value is zero or negative (negative MUST be rejected).
- Trimester defined but no apartments (block creation).
- Currency precision rounding (ensure totals reconcile).

## Requirements *(mandatory - MUST support test-first approach)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements (Each MUST be testable; avoid vague verbs like "optimize")

- **FR-001**: System MUST allow recording a trimester with unique key (YEAR + TRIMESTER_CODE) and associated gas_cost and water_heater_cost (positive numbers).
- **FR-002**: System MUST allow input and persistence of each apartment's water meter reading for the trimester (non-negative integer or decimal).
- **FR-003**: System MUST validate completeness: all registered apartments require a meter reading before trimester status becomes "data-collected".
- **FR-004**: System MUST compute allocation percentages = apartment_reading / total_readings with total of all percentages = 100% ± 0.01.
- **FR-005**: System MUST allocate costs proportionally: allocated_cost_apartment = percentage * (gas_cost + water_heater_cost) with reconciliation rounding rule ensuring sum matches original total within currency precision.
- **FR-006**: System MUST support reallocation after meter edits, archiving previous allocation snapshot with timestamp.
- **FR-007**: System MUST generate per-apartment summary page containing: trimester period, meter reading, percentage, allocated costs breakdown, total due, contact email.
- **FR-008**: System MUST send individualized allocation notifications to each apartment email and record delivery status (success/failure).
- **FR-009**: System MUST log audit events for: trimester creation, meter edit, allocation run, notification batch send, reallocation.
- **FR-010**: System MUST reject negative cost or meter values with descriptive error messages.
- **FR-011**: System MUST handle zero meter readings without error (percentage = 0%).
- **FR-012**: System MUST prevent duplicate trimester creation (must prompt edit instead).
- **FR-013**: System MUST provide an allocation history view listing snapshots with timestamps.
- **FR-014**: System MUST allow exporting allocation data for a trimester as CSV (machine ingest) and PDF summary pages per apartment (print/share) with consistent formatting template.
- **FR-015**: System MUST support multi-user accounts with at least two roles: manager (full create/edit/allocate/send) and viewer (read-only, no edits) secured by username + password authentication.
- **FR-016**: System MUST retain trimester and allocation history (including audit events and snapshots) for a minimum of 5 years before archival or deletion review.

*All clarifications resolved; no remaining NEEDS CLARIFICATION markers.*

### Key Entities *(include if feature involves data)*

- **TrimesterRecord**: Represents a billing period (year, trimester_code, gas_cost, water_heater_cost, status, created_at, updated_at).
- **Apartment**: Represents an individual unit (apartment_id, display_name, contact_email, active flag).
- **MeterReading**: Captures water consumption for an apartment in a trimester (trimester_id, apartment_id, reading_value, entered_at, entered_by).
- **AllocationSnapshot**: Stores allocation results (trimester_id, run_timestamp, per_apartment entries: apartment_id, percentage, allocated_cost, meter_value, version, sum_verification, previous_snapshot_id?).
- **NotificationLog**: Delivery status for a generated email/page (trimester_id, apartment_id, sent_at, status, error_message?).
- **AuditEvent**: Generic audit record (event_type, actor_id, target_type, target_id, old_value, new_value, timestamp).

## Success Criteria *(mandatory - measurable outcomes tied to Principles II, III, IV)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes (Declare performance & UX metrics early; used in Constitution Check)

- **SC-001**: Manager can record a full trimester (costs + all meters for up to 100 apartments) in under 5 minutes of interaction time.
- **SC-002**: Allocation computation completes within 2 seconds for ≤ 200 apartments (p95) and percentages sum accuracy within ±0.01.
- **SC-003**: 100% of apartment summary pages generated without formatting errors; at least 95% of notification sends succeed on first attempt.
- **SC-004**: Dispute rate (requests for manual recalculation) is < 5% of billing cycles after first two cycles.
- **SC-005**: Reallocation after an edit updates pages and history within 3 seconds of trigger.
- **SC-006**: Audit view returns a history list in < 1 second for ≤ 500 events.

### Assumptions
- All apartments are registered beforehand; feature does not cover apartment enrollment flow.
- Trimester definition: 3 periods per year (T1, T2, T3) or 4? (Assuming 3 per prompt referencing "trimester").
- Currency rounding: Round allocated costs to 2 decimals; reconcile difference by adjusting largest allocation by residual.
- Emails: System stores a single contact email per apartment.
- No multi-tenant buildings; single building context.

### Out of Scope
- Payment processing of allocated costs.
- Automatic meter ingestion (manual entry only in initial version).
- Multi-building aggregation.
- Multi-language email templates.

### Risks
- Manual entry errors leading to incorrect allocation.
- Inaccurate or missing meter readings delaying allocation.
- Email delivery failures (spam filtering, invalid addresses).

### Open Questions
None. All prior clarification items resolved (export formats, auth mechanism, retention period).

### Edge Case Testing Strategy
- Rounding reconciliation tests.
- Zero-total (all meters zero) scenario → allocation skipped? (Assuming allocate all zero, manager warning).
- Large apartment count performance test.
- Email failure simulation.


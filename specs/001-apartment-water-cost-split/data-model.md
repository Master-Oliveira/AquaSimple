# Data Model: Apartment Hot Water Cost Allocation

## Entities

### TrimesterRecord
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK, auto-increment | |
| year | integer | 4-digit, >=2020 | |
| trimester_code | text | ENUM(T1,T2,T3) | 3 periods assumed |
| gas_cost | decimal(10,2) | >=0 | Positive only |
| water_heater_cost | decimal(10,2) | >=0 | Positive only |
| status | text | ENUM(draft,data-collected,allocated) | Lifecycle state |
| created_at | datetime | not null | |
| updated_at | datetime | not null | |

Unique Index: (year, trimester_code)

### Apartment
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| display_name | text | not null | Human readable label |
| contact_email | text | valid email | Notification target |
| active | boolean | default true | Inactive apartments excluded from allocation |
| created_at | datetime | not null | |

### MeterReading
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| trimester_id | integer | FK -> TrimesterRecord.id | |
| apartment_id | integer | FK -> Apartment.id | |
| reading_value | decimal(12,3) | >=0 | Precision for consumption |
| entered_at | datetime | not null | |
| entered_by | text | not null | User identifier |

Unique Index: (trimester_id, apartment_id)

### AllocationSnapshot
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| trimester_id | integer | FK -> TrimesterRecord.id | |
| run_timestamp | datetime | not null | |
| version | integer | >=1 | Increment each reallocation |
| total_gas_cost | decimal(10,2) | >=0 | From trimester record |
| total_water_heater_cost | decimal(10,2) | >=0 | From trimester record |
| sum_verification | decimal(10,2) | computed | Rounded sum of allocations |
| previous_snapshot_id | integer | nullable | Chain for history |

### AllocationEntry
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| snapshot_id | integer | FK -> AllocationSnapshot.id | |
| apartment_id | integer | FK -> Apartment.id | |
| meter_value | decimal(12,3) | >=0 | Copied from MeterReading |
| percentage | decimal(7,4) | 0..100 | Stored as percent value |
| allocated_cost | decimal(10,2) | >=0 | Final rounded cost |

Unique Index: (snapshot_id, apartment_id)

### NotificationLog
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| trimester_id | integer | FK -> TrimesterRecord.id | |
| apartment_id | integer | FK -> Apartment.id | |
| sent_at | datetime | nullable | Null if pending |
| status | text | ENUM(pending,sent,failed) | |
| error_message | text | nullable | Failure reason |

### AuditEvent
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | integer | PK | |
| event_type | text | ENUM(trimester_create,meter_edit,allocation_run,notification_send,reallocation) | |
| actor_id | text | not null | User performing action |
| target_type | text | text | E.g., 'TrimesterRecord','MeterReading' |
| target_id | integer | nullable | Target record |
| old_value | text | nullable | JSON encoded snapshot |
| new_value | text | nullable | JSON encoded snapshot |
| timestamp | datetime | not null | |

## Relationships
- Apartment 1..* MeterReading (per trimester)
- TrimesterRecord 1..* MeterReading
- TrimesterRecord 1..* AllocationSnapshot
- AllocationSnapshot 1..* AllocationEntry
- TrimesterRecord 1..* NotificationLog
- Various entities referenced by AuditEvent

## State Transitions (TrimesterRecord)
- draft -> data-collected (all meter readings present)
- data-collected -> allocated (allocation snapshot created)
- allocated -> allocated (reallocation, create new snapshot, version increment)

## Validation Rules
- Costs and meter values must be >= 0 (reject negative).
- Sum of allocation percentages must be within ±0.01 of 100.
- Rounding reconciliation ensures sum of allocated_cost equals total costs.
- Email format validated before notification send; failed sends recorded with error.

## Indexing Strategy
- Unique composite indices for trimester uniqueness & allocation entries.
- Indices on foreign keys for performance.

## Archival Strategy
- Records older than 5 years flagged for archival review (separate process outside MVP).

# Quickstart: Apartment Hot Water Cost Allocation

## Prerequisites
- Node 20+
- SQLite3 installed or library available
- Local SMTP relay credentials (for email notifications)

## 1. Initialize Database
Run migration script to create tables (TrimesterRecord, Apartment, MeterReading, AllocationSnapshot, AllocationEntry, NotificationLog, AuditEvent).

## 2. Start Backend Server
Start Node server (e.g., `npm run dev`) exposing REST endpoints in `openapi.yaml`.

## 3. Add Apartments
Create apartment records (id, name, email). These populate selection list in UI.

## 4. Create Trimester
Enter year, trimester code (T1/T2/T3), gas cost, water heater cost.

## 5. Enter Meter Readings
Input each apartment reading; ensure none missing. Status moves to `data-collected`.

## 6. Run Allocation
Trigger allocation; snapshot created (version=1) and status becomes `allocated`.

## 7. Review Results
View per-apartment table with meter_value, percentage, allocated_cost, total. Export CSV or PDF if needed.

## 8. Send Notifications
Initiate send; monitor notification log for failures. Retry failed sends.

## 9. Reallocate (If Needed)
Edit a meter reading → run allocation again → new snapshot version incremented. Regenerate pages.

## 10. Audit & History
Access audit view to inspect changes and previous allocations.

## Performance Notes
- Allocation target: ≤2s p95 for 200 apartments
- Reallocation and export should complete rapidly (<1s typical)

## Next Steps
- Establish performance baseline file
- Implement automated tests per plan (unit, contract, integration)

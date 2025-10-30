import { z } from 'zod';

// Base schemas for common types
export const DateTimeSchema = z.string().datetime();
export const DecimalSchema = z.string().regex(/^\d+(\.\d{1,2})?$/);
export const PositiveDecimalSchema = z.string().regex(/^\d+(\.\d{1,2})?$/).refine(
  (val) => parseFloat(val) >= 0, 
  { message: "Value must be non-negative" }
);

// Enums
export const TrimesterCodeSchema = z.enum(['T1', 'T2', 'T3']);
export const TrimesterStatusSchema = z.enum(['draft', 'data-collected', 'allocated']);
export const NotificationStatusSchema = z.enum(['pending', 'sent', 'failed']);
export const AuditEventTypeSchema = z.enum([
  'trimester_create', 
  'meter_edit', 
  'allocation_run', 
  'notification_send', 
  'reallocation'
]);

// TrimesterRecord schemas
export const TrimesterRecordCreateSchema = z.object({
  year: z.number().int().min(2020),
  trimester_code: TrimesterCodeSchema,
  gas_cost: PositiveDecimalSchema,
  water_heater_cost: PositiveDecimalSchema,
});

export const TrimesterRecordUpdateSchema = TrimesterRecordCreateSchema.partial().extend({
  status: TrimesterStatusSchema.optional(),
});

export const TrimesterRecordSchema = TrimesterRecordCreateSchema.extend({
  id: z.number().int().positive(),
  status: TrimesterStatusSchema,
  created_at: DateTimeSchema,
  updated_at: DateTimeSchema,
});

// Apartment schemas
export const ApartmentCreateSchema = z.object({
  display_name: z.string().min(1).max(100),
  contact_email: z.string().email().optional(),
  active: z.boolean().default(true),
});

export const ApartmentUpdateSchema = ApartmentCreateSchema.partial();

export const ApartmentSchema = ApartmentCreateSchema.extend({
  id: z.number().int().positive(),
  created_at: DateTimeSchema,
});

// MeterReading schemas
export const MeterReadingCreateSchema = z.object({
  trimester_id: z.number().int().positive(),
  apartment_id: z.number().int().positive(),
  reading_value: z.string().regex(/^\d+(\.\d{1,3})?$/).refine(
    (val) => parseFloat(val) >= 0,
    { message: "Reading value must be non-negative" }
  ),
  entered_by: z.string().min(1).max(100),
});

export const MeterReadingUpdateSchema = MeterReadingCreateSchema.partial().omit({
  trimester_id: true,
  apartment_id: true,
});

export const MeterReadingSchema = MeterReadingCreateSchema.extend({
  id: z.number().int().positive(),
  entered_at: DateTimeSchema,
});

// AllocationSnapshot schemas
export const AllocationSnapshotCreateSchema = z.object({
  trimester_id: z.number().int().positive(),
  version: z.number().int().min(1),
  total_gas_cost: PositiveDecimalSchema,
  total_water_heater_cost: PositiveDecimalSchema,
  sum_verification: DecimalSchema,
  previous_snapshot_id: z.number().int().positive().optional(),
});

export const AllocationSnapshotSchema = AllocationSnapshotCreateSchema.extend({
  id: z.number().int().positive(),
  run_timestamp: DateTimeSchema,
});

// AllocationEntry schemas
export const AllocationEntryCreateSchema = z.object({
  snapshot_id: z.number().int().positive(),
  apartment_id: z.number().int().positive(),
  meter_value: z.string().regex(/^\d+(\.\d{1,3})?$/).refine(
    (val) => parseFloat(val) >= 0,
    { message: "Meter value must be non-negative" }
  ),
  percentage: z.string().regex(/^\d+(\.\d{1,4})?$/).refine(
    (val) => {
      const num = parseFloat(val);
      return num >= 0 && num <= 100;
    },
    { message: "Percentage must be between 0 and 100" }
  ),
  allocated_cost: PositiveDecimalSchema,
});

export const AllocationEntrySchema = AllocationEntryCreateSchema.extend({
  id: z.number().int().positive(),
});

// NotificationLog schemas
export const NotificationLogCreateSchema = z.object({
  trimester_id: z.number().int().positive(),
  apartment_id: z.number().int().positive(),
  status: NotificationStatusSchema.default('pending'),
  error_message: z.string().optional(),
});

export const NotificationLogUpdateSchema = z.object({
  sent_at: DateTimeSchema.optional(),
  status: NotificationStatusSchema,
  error_message: z.string().optional(),
});

export const NotificationLogSchema = NotificationLogCreateSchema.extend({
  id: z.number().int().positive(),
  sent_at: DateTimeSchema.optional(),
});

// AuditEvent schemas
export const AuditEventCreateSchema = z.object({
  event_type: AuditEventTypeSchema,
  actor_id: z.string().min(1).max(100),
  target_type: z.string().min(1).max(50),
  target_id: z.number().int().positive().optional(),
  old_value: z.string().optional(),
  new_value: z.string().optional(),
});

export const AuditEventSchema = AuditEventCreateSchema.extend({
  id: z.number().int().positive(),
  timestamp: DateTimeSchema,
});

// TypeScript types inferred from schemas
export type TrimesterRecordCreate = z.infer<typeof TrimesterRecordCreateSchema>;
export type TrimesterRecordUpdate = z.infer<typeof TrimesterRecordUpdateSchema>;
export type TrimesterRecord = z.infer<typeof TrimesterRecordSchema>;

export type ApartmentCreate = z.infer<typeof ApartmentCreateSchema>;
export type ApartmentUpdate = z.infer<typeof ApartmentUpdateSchema>;
export type Apartment = z.infer<typeof ApartmentSchema>;

export type MeterReadingCreate = z.infer<typeof MeterReadingCreateSchema>;
export type MeterReadingUpdate = z.infer<typeof MeterReadingUpdateSchema>;
export type MeterReading = z.infer<typeof MeterReadingSchema>;

export type AllocationSnapshotCreate = z.infer<typeof AllocationSnapshotCreateSchema>;
export type AllocationSnapshot = z.infer<typeof AllocationSnapshotSchema>;

export type AllocationEntryCreate = z.infer<typeof AllocationEntryCreateSchema>;
export type AllocationEntry = z.infer<typeof AllocationEntrySchema>;

export type NotificationLogCreate = z.infer<typeof NotificationLogCreateSchema>;
export type NotificationLogUpdate = z.infer<typeof NotificationLogUpdateSchema>;
export type NotificationLog = z.infer<typeof NotificationLogSchema>;

export type AuditEventCreate = z.infer<typeof AuditEventCreateSchema>;
export type AuditEvent = z.infer<typeof AuditEventSchema>;

// Utility types
export type TrimesterCode = z.infer<typeof TrimesterCodeSchema>;
export type TrimesterStatus = z.infer<typeof TrimesterStatusSchema>;
export type NotificationStatus = z.infer<typeof NotificationStatusSchema>;
export type AuditEventType = z.infer<typeof AuditEventTypeSchema>;

// Validation helper functions
export function validateTrimesterRecordCreate(data: unknown): TrimesterRecordCreate {
  return TrimesterRecordCreateSchema.parse(data);
}

export function validateApartmentCreate(data: unknown): ApartmentCreate {
  return ApartmentCreateSchema.parse(data);
}

export function validateMeterReadingCreate(data: unknown): MeterReadingCreate {
  return MeterReadingCreateSchema.parse(data);
}

export function validateAllocationEntryCreate(data: unknown): AllocationEntryCreate {
  return AllocationEntryCreateSchema.parse(data);
}

export function validateNotificationLogCreate(data: unknown): NotificationLogCreate {
  return NotificationLogCreateSchema.parse(data);
}

export function validateAuditEventCreate(data: unknown): AuditEventCreate {
  return AuditEventCreateSchema.parse(data);
}
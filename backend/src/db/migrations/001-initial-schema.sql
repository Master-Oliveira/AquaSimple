-- Initial schema for apartment hot water cost allocation system
-- Migration: 001-initial-schema.sql

-- Create tables based on data-model.md

CREATE TABLE IF NOT EXISTS trimester_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year INTEGER NOT NULL CHECK (year >= 2020),
    trimester_code TEXT NOT NULL CHECK (trimester_code IN ('T1', 'T2', 'T3')),
    gas_cost DECIMAL(10,2) NOT NULL CHECK (gas_cost >= 0),
    water_heater_cost DECIMAL(10,2) NOT NULL CHECK (water_heater_cost >= 0),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'data-collected', 'allocated')),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(year, trimester_code)
);

CREATE TABLE IF NOT EXISTS apartments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    display_name TEXT NOT NULL,
    contact_email TEXT,
    active BOOLEAN NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS meter_readings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trimester_id INTEGER NOT NULL,
    apartment_id INTEGER NOT NULL,
    reading_value DECIMAL(12,3) NOT NULL CHECK (reading_value >= 0),
    entered_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    entered_by TEXT NOT NULL,
    FOREIGN KEY (trimester_id) REFERENCES trimester_records(id) ON DELETE CASCADE,
    FOREIGN KEY (apartment_id) REFERENCES apartments(id) ON DELETE CASCADE,
    UNIQUE(trimester_id, apartment_id)
);

CREATE TABLE IF NOT EXISTS allocation_snapshots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trimester_id INTEGER NOT NULL,
    run_timestamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    version INTEGER NOT NULL CHECK (version >= 1),
    total_gas_cost DECIMAL(10,2) NOT NULL CHECK (total_gas_cost >= 0),
    total_water_heater_cost DECIMAL(10,2) NOT NULL CHECK (total_water_heater_cost >= 0),
    sum_verification DECIMAL(10,2) NOT NULL,
    previous_snapshot_id INTEGER,
    FOREIGN KEY (trimester_id) REFERENCES trimester_records(id) ON DELETE CASCADE,
    FOREIGN KEY (previous_snapshot_id) REFERENCES allocation_snapshots(id)
);

CREATE TABLE IF NOT EXISTS allocation_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    snapshot_id INTEGER NOT NULL,
    apartment_id INTEGER NOT NULL,
    meter_value DECIMAL(12,3) NOT NULL CHECK (meter_value >= 0),
    percentage DECIMAL(7,4) NOT NULL CHECK (percentage >= 0 AND percentage <= 100),
    allocated_cost DECIMAL(10,2) NOT NULL CHECK (allocated_cost >= 0),
    FOREIGN KEY (snapshot_id) REFERENCES allocation_snapshots(id) ON DELETE CASCADE,
    FOREIGN KEY (apartment_id) REFERENCES apartments(id) ON DELETE CASCADE,
    UNIQUE(snapshot_id, apartment_id)
);

CREATE TABLE IF NOT EXISTS notification_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trimester_id INTEGER NOT NULL,
    apartment_id INTEGER NOT NULL,
    sent_at DATETIME,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
    error_message TEXT,
    FOREIGN KEY (trimester_id) REFERENCES trimester_records(id) ON DELETE CASCADE,
    FOREIGN KEY (apartment_id) REFERENCES apartments(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS audit_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type TEXT NOT NULL CHECK (event_type IN ('trimester_create', 'meter_edit', 'allocation_run', 'notification_send', 'reallocation')),
    actor_id TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id INTEGER,
    old_value TEXT,
    new_value TEXT,
    timestamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_meter_readings_trimester ON meter_readings(trimester_id);
CREATE INDEX IF NOT EXISTS idx_meter_readings_apartment ON meter_readings(apartment_id);
CREATE INDEX IF NOT EXISTS idx_allocation_snapshots_trimester ON allocation_snapshots(trimester_id);
CREATE INDEX IF NOT EXISTS idx_allocation_entries_snapshot ON allocation_entries(snapshot_id);
CREATE INDEX IF NOT EXISTS idx_allocation_entries_apartment ON allocation_entries(apartment_id);
CREATE INDEX IF NOT EXISTS idx_notification_logs_trimester ON notification_logs(trimester_id);
CREATE INDEX IF NOT EXISTS idx_notification_logs_apartment ON notification_logs(apartment_id);
CREATE INDEX IF NOT EXISTS idx_audit_events_timestamp ON audit_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_audit_events_actor ON audit_events(actor_id);
CREATE INDEX IF NOT EXISTS idx_audit_events_target ON audit_events(target_type, target_id);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER IF NOT EXISTS update_trimester_records_updated_at
    AFTER UPDATE ON trimester_records
    FOR EACH ROW
BEGIN
    UPDATE trimester_records 
    SET updated_at = CURRENT_TIMESTAMP 
    WHERE id = NEW.id;
END;
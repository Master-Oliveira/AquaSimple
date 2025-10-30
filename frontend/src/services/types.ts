// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
}

// Core entity types
export interface Apartment {
  id: number;
  display_name: string;
  contact_email?: string;
  active: boolean;
  created_at: string;
}

export interface ApartmentCreate {
  display_name: string;
  contact_email?: string;
  active?: boolean;
}

export interface ApartmentUpdate {
  display_name?: string;
  contact_email?: string;
  active?: boolean;
}

export interface TrimesterRecord {
  id: number;
  year: number;
  trimester_code: 'T1' | 'T2' | 'T3';
  gas_cost: string;
  water_heater_cost: string;
  status: 'draft' | 'active' | 'finalized' | 'archived';
  created_at: string;
}

export interface TrimesterRecordCreate {
  year: number;
  trimester_code: 'T1' | 'T2' | 'T3';
  gas_cost: string;
  water_heater_cost: string;
}

export interface TrimesterRecordUpdate {
  year?: number;
  trimester_code?: 'T1' | 'T2' | 'T3';
  gas_cost?: string;
  water_heater_cost?: string;
  status?: 'draft' | 'active' | 'finalized' | 'archived';
}

export interface MeterReading {
  id: number;
  trimester_id: number;
  apartment_id: number;
  reading_value: string;
  entered_at: string;
  entered_by: string;
}

export interface MeterReadingCreate {
  trimester_id: number;
  apartment_id: number;
  reading_value: string;
  entered_by: string;
}

export interface MeterReadingUpdate {
  reading_value?: string;
  entered_by?: string;
}

export interface TrimesterReadingStatus {
  total_apartments: number;
  readings_entered: number;
  completion_percentage: number;
  missing_apartments: Array<{
    id: number;
    display_name: string;
  }>;
}

// Health check response
export interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  database: 'connected' | 'disconnected';
  version: string;
  error?: string;
}

// API error type
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
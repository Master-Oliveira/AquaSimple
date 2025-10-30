// Test helpers and mock data for frontend tests
import { Apartment, TrimesterRecord, MeterReading } from '../services/types';
import { vi } from 'vitest';

// Mock Apartments
export const mockApartments: Apartment[] = [
  {
    id: 1,
    display_name: 'Apartment 1A',
    contact_email: 'tenant1@example.com',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    display_name: 'Apartment 2B', 
    contact_email: 'tenant2@example.com',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 3,
    display_name: 'Apartment 3C',
    contact_email: 'tenant3@example.com',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
];

// Mock Trimesters
export const mockTrimesters: TrimesterRecord[] = [
  {
    id: 1,
    year: 2024,
    trimester_code: 'T1',
    gas_cost: '150.00',
    water_heater_cost: '75.00',
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    year: 2024,
    trimester_code: 'T2',
    gas_cost: '125.00',
    water_heater_cost: '60.00',
    status: 'finalized',
    created_at: '2024-05-01T00:00:00Z',
  },
];

// Mock Meter Readings
export const mockMeterReadings: MeterReading[] = [
  {
    id: 1,
    trimester_id: 1,
    apartment_id: 1,
    reading_value: '1234.567',
    entered_by: 'Manager',
    entered_at: '2024-01-15T00:00:00Z',
  },
  {
    id: 2,
    trimester_id: 1,
    apartment_id: 2,
    reading_value: '987.654',
    entered_by: 'Manager',
    entered_at: '2024-01-15T00:00:00Z',
  },
];

// Mock hooks
export const mockUseApartments = () => ({
  data: mockApartments,
  loading: false,
  error: null,
  refetch: vi.fn(),
});

export const mockUseTrimesters = () => ({
  data: mockTrimesters,
  loading: false,
  error: null,
  refetch: vi.fn(),
});

export const mockUseMeterReadings = () => ({
  data: mockMeterReadings,
  loading: false,
  error: null,
  refetch: vi.fn(),
});

export const mockUseApartmentOperations = () => ({
  create: { execute: vi.fn(), loading: false, error: null },
  update: { execute: vi.fn(), loading: false, error: null },
  remove: { execute: vi.fn(), loading: false, error: null },
});

export const mockUseTrimesterOperations = () => ({
  create: { execute: vi.fn(), loading: false, error: null },
  update: { execute: vi.fn(), loading: false, error: null },
  remove: { execute: vi.fn(), loading: false, error: null },
});

export const mockUseMeterReadingOperations = () => ({
  create: { execute: vi.fn(), loading: false, error: null },
  update: { execute: vi.fn(), loading: false, error: null },
  remove: { execute: vi.fn(), loading: false, error: null },
});

// Viewport testing utilities
export const setViewportWidth = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
  
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => {
      const matches = (() => {
        if (query.includes('max-width: 767px')) return width < 768;
        if (query.includes('min-width: 768px') && query.includes('max-width: 1023px')) return width >= 768 && width < 1024;
        if (query.includes('min-width: 1024px')) return width >= 1024;
        if (query.includes('min-width: 768px')) return width >= 768;
        return false;
      })();
      
      return {
        matches,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => {},
      };
    },
  });
  
  window.dispatchEvent(new Event('resize'));
};

// Test data attributes helper
export const getTestId = (element: Element, testId: string) => {
  return element.querySelector(`[data-testid="${testId}"]`);
};

// Touch target size validation
export const validateTouchTarget = (element: Element, minSize = 44) => {
  const computedStyle = window.getComputedStyle(element as HTMLElement);
  const width = parseInt(computedStyle.width);
  const height = parseInt(computedStyle.height);
  
  return width >= minSize && height >= minSize;
};
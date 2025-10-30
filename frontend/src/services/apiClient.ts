import {
  ApiResponse,
  ApiError,
  Apartment,
  ApartmentCreate,
  ApartmentUpdate,
  TrimesterRecord,
  TrimesterRecordCreate,
  TrimesterRecordUpdate,
  MeterReading,
  MeterReadingCreate,
  MeterReadingUpdate,
  TrimesterReadingStatus,
  HealthStatus,
} from './types';

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3001') {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const config: RequestInit = {
      headers: { ...defaultHeaders, ...options.headers },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(
          data.error || `HTTP ${response.status}: ${response.statusText}`,
          response.status,
          data
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      
      // Network or other errors
      throw new ApiError(
        error instanceof Error ? error.message : 'Network error occurred',
        0
      );
    }
  }

  // Health check
  async getHealth(): Promise<HealthStatus> {
    const response = await this.request<HealthStatus>('/health');
    return response.data!;
  }

  // Apartment endpoints
  async getApartments(): Promise<Apartment[]> {
    const response = await this.request<Apartment[]>('/api/apartments');
    return response.data || [];
  }

  async getActiveApartments(): Promise<Apartment[]> {
    const response = await this.request<Apartment[]>('/api/apartments/active');
    return response.data || [];
  }

  async getApartment(id: number): Promise<Apartment | null> {
    try {
      const response = await this.request<Apartment>(`/api/apartments/${id}`);
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async createApartment(data: ApartmentCreate): Promise<Apartment> {
    const response = await this.request<Apartment>('/api/apartments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async updateApartment(id: number, data: ApartmentUpdate): Promise<Apartment | null> {
    try {
      const response = await this.request<Apartment>(`/api/apartments/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async deleteApartment(id: number): Promise<boolean> {
    try {
      await this.request(`/api/apartments/${id}`, { method: 'DELETE' });
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return false;
      }
      throw error;
    }
  }

  async deactivateApartment(id: number): Promise<Apartment | null> {
    try {
      const response = await this.request<Apartment>(`/api/apartments/${id}/deactivate`, {
        method: 'PATCH',
      });
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async activateApartment(id: number): Promise<Apartment | null> {
    try {
      const response = await this.request<Apartment>(`/api/apartments/${id}/activate`, {
        method: 'PATCH',
      });
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  // Trimester endpoints
  async getTrimesters(): Promise<TrimesterRecord[]> {
    const response = await this.request<TrimesterRecord[]>('/api/trimesters');
    return response.data || [];
  }

  async getTrimester(id: number): Promise<TrimesterRecord | null> {
    try {
      const response = await this.request<TrimesterRecord>(`/api/trimesters/${id}`);
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async getTrimesterByPeriod(year: number, trimesterCode: 'T1' | 'T2' | 'T3'): Promise<TrimesterRecord | null> {
    try {
      const response = await this.request<TrimesterRecord>(`/api/trimesters/${year}/${trimesterCode}`);
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async createTrimester(data: TrimesterRecordCreate): Promise<TrimesterRecord> {
    const response = await this.request<TrimesterRecord>('/api/trimesters', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async updateTrimester(id: number, data: TrimesterRecordUpdate): Promise<TrimesterRecord | null> {
    try {
      const response = await this.request<TrimesterRecord>(`/api/trimesters/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async deleteTrimester(id: number): Promise<boolean> {
    try {
      await this.request(`/api/trimesters/${id}`, { method: 'DELETE' });
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return false;
      }
      throw error;
    }
  }

  // Meter reading endpoints
  async getMeterReading(id: number): Promise<MeterReading | null> {
    try {
      const response = await this.request<MeterReading>(`/api/meter-readings/${id}`);
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async getMeterReadingByTrimesterAndApartment(
    trimesterId: number,
    apartmentId: number
  ): Promise<MeterReading | null> {
    try {
      const response = await this.request<MeterReading>(
        `/api/meter-readings/trimester/${trimesterId}/apartment/${apartmentId}`
      );
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async getMeterReadingsByTrimester(trimesterId: number): Promise<MeterReading[]> {
    const response = await this.request<MeterReading[]>(`/api/meter-readings/trimester/${trimesterId}`);
    return response.data || [];
  }

  async getMeterReadingsByApartment(apartmentId: number): Promise<MeterReading[]> {
    const response = await this.request<MeterReading[]>(`/api/meter-readings/apartment/${apartmentId}`);
    return response.data || [];
  }

  async createMeterReading(data: MeterReadingCreate): Promise<MeterReading> {
    const response = await this.request<MeterReading>('/api/meter-readings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async updateMeterReading(id: number, data: MeterReadingUpdate): Promise<MeterReading | null> {
    try {
      const response = await this.request<MeterReading>(`/api/meter-readings/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return response.data || null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async deleteMeterReading(id: number): Promise<boolean> {
    try {
      await this.request(`/api/meter-readings/${id}`, { method: 'DELETE' });
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return false;
      }
      throw error;
    }
  }

  async getTrimesterReadingStatus(trimesterId: number): Promise<TrimesterReadingStatus> {
    const response = await this.request<TrimesterReadingStatus>(
      `/api/meter-readings/trimester/${trimesterId}/status`
    );
    return response.data!;
  }

  async checkMeterReadingExists(trimesterId: number, apartmentId: number): Promise<boolean> {
    const response = await this.request<{ exists: boolean }>(
      `/api/meter-readings/check/${trimesterId}/${apartmentId}`
    );
    return response.data?.exists || false;
  }
}

// Create a default instance
export const apiClient = new ApiClient();
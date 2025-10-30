import { useState, useEffect, useCallback } from 'react';
import { apiClient } from './apiClient';
import { ApiError } from './types';

// Generic hook for API calls
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      const errorMessage = err instanceof ApiError 
        ? err.message 
        : err instanceof Error 
        ? err.message 
        : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    execute();
  }, [execute]);

  const refetch = useCallback(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch };
}

// Hook for async operations (create, update, delete)
export function useAsyncOperation<T, P = void>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (
    operation: (params: P) => Promise<T>,
    params: P
  ): Promise<T | null> => {
    try {
      setLoading(true);
      setError(null);
      const result = await operation(params);
      return result;
    } catch (err) {
      const errorMessage = err instanceof ApiError 
        ? err.message 
        : err instanceof Error 
        ? err.message 
        : 'An unknown error occurred';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { execute, loading, error, clearError };
}

// Specific hooks for common operations

export function useApartments() {
  return useApi(() => apiClient.getApartments());
}

export function useActiveApartments() {
  return useApi(() => apiClient.getActiveApartments());
}

export function useTrimesters() {
  return useApi(() => apiClient.getTrimesters());
}

export function useTrimester(id: number | null) {
  return useApi(
    () => id ? apiClient.getTrimester(id) : Promise.resolve(null),
    [id]
  );
}

export function useMeterReadingsByTrimester(trimesterId: number | null) {
  return useApi(
    () => trimesterId ? apiClient.getMeterReadingsByTrimester(trimesterId) : Promise.resolve([]),
    [trimesterId]
  );
}

export function useTrimesterReadingStatus(trimesterId: number | null) {
  return useApi(
    () => trimesterId ? apiClient.getTrimesterReadingStatus(trimesterId) : Promise.resolve(null),
    [trimesterId]
  );
}

// Operations hooks
export function useApartmentOperations() {
  const create = useAsyncOperation<any, Parameters<typeof apiClient.createApartment>[0]>();
  const update = useAsyncOperation<any, { id: number; data: Parameters<typeof apiClient.updateApartment>[1] }>();
  const remove = useAsyncOperation<boolean, number>();
  const deactivate = useAsyncOperation<any, number>();
  const activate = useAsyncOperation<any, number>();

  return {
    create: {
      ...create,
      execute: (data: Parameters<typeof apiClient.createApartment>[0]) =>
        create.execute((params) => apiClient.createApartment(params), data),
    },
    update: {
      ...update,
      execute: (id: number, data: Parameters<typeof apiClient.updateApartment>[1]) =>
        update.execute((params) => apiClient.updateApartment(params.id, params.data), { id, data }),
    },
    remove: {
      ...remove,
      execute: (id: number) =>
        remove.execute((params) => apiClient.deleteApartment(params), id),
    },
    deactivate: {
      ...deactivate,
      execute: (id: number) =>
        deactivate.execute((params) => apiClient.deactivateApartment(params), id),
    },
    activate: {
      ...activate,
      execute: (id: number) =>
        activate.execute((params) => apiClient.activateApartment(params), id),
    },
  };
}

export function useTrimesterOperations() {
  const create = useAsyncOperation<any, Parameters<typeof apiClient.createTrimester>[0]>();
  const update = useAsyncOperation<any, { id: number; data: Parameters<typeof apiClient.updateTrimester>[1] }>();
  const remove = useAsyncOperation<boolean, number>();

  return {
    create: {
      ...create,
      execute: (data: Parameters<typeof apiClient.createTrimester>[0]) =>
        create.execute((params) => apiClient.createTrimester(params), data),
    },
    update: {
      ...update,
      execute: (id: number, data: Parameters<typeof apiClient.updateTrimester>[1]) =>
        update.execute((params) => apiClient.updateTrimester(params.id, params.data), { id, data }),
    },
    remove: {
      ...remove,
      execute: (id: number) =>
        remove.execute((params) => apiClient.deleteTrimester(params), id),
    },
  };
}

export function useMeterReadingOperations() {
  const create = useAsyncOperation<any, Parameters<typeof apiClient.createMeterReading>[0]>();
  const update = useAsyncOperation<any, { id: number; data: Parameters<typeof apiClient.updateMeterReading>[1] }>();
  const remove = useAsyncOperation<boolean, number>();

  return {
    create: {
      ...create,
      execute: (data: Parameters<typeof apiClient.createMeterReading>[0]) =>
        create.execute((params) => apiClient.createMeterReading(params), data),
    },
    update: {
      ...update,
      execute: (id: number, data: Parameters<typeof apiClient.updateMeterReading>[1]) =>
        update.execute((params) => apiClient.updateMeterReading(params.id, params.data), { id, data }),
    },
    remove: {
      ...remove,
      execute: (id: number) =>
        remove.execute((params) => apiClient.deleteMeterReading(params), id),
    },
  };
}
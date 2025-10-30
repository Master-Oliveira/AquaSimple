import React, { useState } from 'react';
import { Apartment } from '../services/types';
import { useApartments, useApartmentOperations } from '../services/hooks';
import { LoadingSpinner, ErrorDisplay, EmptyState } from './common';

export interface ApartmentListProps {
  onCreateNew?: () => void;
  onEdit?: (apartment: Apartment) => void;
  onViewMeterReadings?: (apartment: Apartment) => void;
}

export const ApartmentList: React.FC<ApartmentListProps> = ({
  onCreateNew,
  onEdit,
  onViewMeterReadings
}) => {
  const { data: apartments, loading, error, refetch } = useApartments();
  const { remove } = useApartmentOperations();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (apartment: Apartment) => {
    if (!window.confirm(`Are you sure you want to delete apartment ${apartment.display_name}? This will also delete all associated meter readings.`)) {
      return;
    }

    setDeletingId(apartment.id);
    try {
      await remove.execute(apartment.id);
      refetch();
    } catch (error) {
      // Error is handled by the hook
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorDisplay 
        error={error} 
        onRetry={refetch}
        className="mx-auto max-w-md"
      />
    );
  }

  if (!apartments || apartments.length === 0) {
    const emptyStateProps = {
      title: "No apartments found",
      description: "No apartments found in the system.",
      ...(onCreateNew ? {
        action: {
          label: "Add First Apartment",
          onClick: onCreateNew
        }
      } : {})
    };
    
    return <EmptyState {...emptyStateProps} />;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Apartments
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            {apartments.length} apartment{apartments.length !== 1 ? 's' : ''} registered
          </p>
        </div>
        
        {onCreateNew && (
          <button
            onClick={onCreateNew}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Apartment
          </button>
        )}
      </div>

      <ul className="divide-y divide-gray-200">
        {apartments.map((apartment: Apartment) => (
          <li key={apartment.id} className="px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-800">
                      {apartment.id}
                    </span>
                  </div>
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    <p className="text-sm font-medium text-gray-900">
                      {apartment.display_name}
                    </p>
                    <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      apartment.active 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {apartment.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Email: {apartment.contact_email || 'Not provided'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {onViewMeterReadings && (
                  <button
                    onClick={() => onViewMeterReadings(apartment)}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Meter Readings
                  </button>
                )}
                
                {onEdit && (
                  <button
                    onClick={() => onEdit(apartment)}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => handleDelete(apartment)}
                  disabled={deletingId === apartment.id}
                  className="inline-flex items-center px-3 py-1 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deletingId === apartment.id ? (
                    <LoadingSpinner size="small" />
                  ) : (
                    'Delete'
                  )}
                </button>
              </div>
            </div>

            <div className="mt-2">
              <p className="flex items-center text-sm text-gray-500">
                Created: {formatDate(apartment.created_at)}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {remove.error && (
        <div className="px-4 py-3 border-t border-gray-200">
          <ErrorDisplay error={remove.error} />
        </div>
      )}
    </div>
  );
};
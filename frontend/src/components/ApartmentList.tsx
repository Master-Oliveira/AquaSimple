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
    <div className="container py-6">
      <div className="card">
        <div className="card-header">
          <div className="card-header-content">
            <div>
              <h1 className="card-title">Apartments</h1>
              <p className="card-subtitle">
                {apartments.length} apartment{apartments.length !== 1 ? 's' : ''} registered
              </p>
            </div>
            
            {onCreateNew && (
              <div className="card-header-actions">
                <button
                  onClick={onCreateNew}
                  className="btn btn-primary btn-mobile-full"
                >
                  <span className="mobile-only">Add</span>
                  <span className="tablet-only desktop-only">Add Apartment</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="card-body p-0">
          <div className="grid gap-4 p-6 tablet-only desktop-only">
            {apartments.map((apartment: Apartment) => (
              <div key={apartment.id} className="card card-borderless">
                <div className="card-body">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="card-icon">
                        {apartment.id}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-heading-sm font-semibold text-content-primary">
                            {apartment.display_name}
                          </h3>
                          <span className={`table-cell-status ${
                            apartment.active 
                              ? 'table-cell-status-success'
                              : 'table-cell-status-danger'
                          }`}>
                            {apartment.active ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <p className="text-body-sm text-content-secondary">
                          Email: {apartment.contact_email || 'Not provided'}
                        </p>
                        <p className="text-caption text-content-tertiary mt-1">
                          Created: {formatDate(apartment.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {onViewMeterReadings && (
                        <button
                          onClick={() => onViewMeterReadings(apartment)}
                          className="btn btn-secondary btn-sm"
                        >
                          Readings
                        </button>
                      )}
                      
                      {onEdit && (
                        <button
                          onClick={() => onEdit(apartment)}
                          className="btn btn-outline btn-sm"
                        >
                          Edit
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(apartment)}
                        disabled={deletingId === apartment.id}
                        className="btn btn-danger btn-sm"
                      >
                        {deletingId === apartment.id ? (
                          <LoadingSpinner size="small" />
                        ) : (
                          'Delete'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile card layout */}
          <div className="mobile-only">
            <div className="grid gap-3 p-4">
              {apartments.map((apartment: Apartment) => (
                <div key={apartment.id} className="card card-compact">
                  <div className="card-body">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="avatar avatar-sm bg-primary-100 text-primary">
                          {apartment.id}
                        </div>
                        <div>
                          <h3 className="text-heading-sm font-semibold text-content-primary">
                            {apartment.display_name}
                          </h3>
                          <span className={`table-cell-status ${
                            apartment.active 
                              ? 'table-cell-status-success'
                              : 'table-cell-status-danger'
                          }`}>
                            {apartment.active ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-body-sm text-content-secondary">
                        <span className="font-medium">Email:</span> {apartment.contact_email || 'Not provided'}
                      </p>
                      <p className="text-caption text-content-tertiary">
                        <span className="font-medium">Created:</span> {formatDate(apartment.created_at)}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      {onViewMeterReadings && (
                        <button
                          onClick={() => onViewMeterReadings(apartment)}
                          className="btn btn-secondary w-full"
                        >
                          View Meter Readings
                        </button>
                      )}
                      
                      <div className="flex gap-2">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(apartment)}
                            className="btn btn-outline flex-1"
                          >
                            Edit
                          </button>
                        )}

                        <button
                          onClick={() => handleDelete(apartment)}
                          disabled={deletingId === apartment.id}
                          className="btn btn-danger flex-1"
                        >
                          {deletingId === apartment.id ? (
                            <LoadingSpinner size="small" />
                          ) : (
                            'Delete'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {remove.error && (
          <div className="card-footer">
            <ErrorDisplay error={remove.error} />
          </div>
        )}
      </div>
    </div>
  );
};
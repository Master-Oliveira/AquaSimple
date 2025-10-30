import React, { useState } from 'react';
import { TrimesterRecord } from '../services/types';
import { useTrimesters, useTrimesterOperations } from '../services/hooks';
import { LoadingSpinner, ErrorDisplay, EmptyState } from './common';

export interface TrimesterListProps {
  onEditTrimester?: (trimester: TrimesterRecord) => void;
  onCreateTrimester?: () => void;
}

export const TrimesterList: React.FC<TrimesterListProps> = ({
  onEditTrimester,
  onCreateTrimester
}) => {
  const { data: trimesters, loading, error, refetch } = useTrimesters();
  const { remove } = useTrimesterOperations();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (trimester: TrimesterRecord) => {
    if (!confirm(`Are you sure you want to delete ${trimester.year} ${trimester.trimester_code}?`)) {
      return;
    }

    setDeletingId(trimester.id);
    const success = await remove.execute(trimester.id);
    setDeletingId(null);

    if (success) {
      refetch();
    }
  };

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(parseFloat(amount));
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      draft: 'table-cell-status table-cell-status-warning',
      active: 'table-cell-status table-cell-status-success',
      finalized: 'table-cell-status table-cell-status-info',
      archived: 'table-cell-status table-cell-status-secondary',
    };

    return (
      <span className={statusMap[status as keyof typeof statusMap] || statusMap.draft}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return <LoadingSpinner size="large" className="py-12" />;
  }

  if (error) {
    return <ErrorDisplay error={error} onRetry={refetch} className="my-4" />;
  }

  if (!trimesters || trimesters.length === 0) {
    const emptyStateProps: React.ComponentProps<typeof EmptyState> = {
      title: "No trimesters found",
      description: "Get started by creating your first trimester.",
    };
    
    if (onCreateTrimester) {
      emptyStateProps.action = {
        label: "Create Trimester",
        onClick: onCreateTrimester
      };
    }
    
    return <EmptyState {...emptyStateProps} />;
  }

  return (
    <div className="card">
      <div className="responsive-header">
        <div className="header-content">
          <h3 className="heading-lg">
            Trimesters
          </h3>
          <p className="text-content-secondary">
            Manage trimester periods and associated costs.
          </p>
        </div>
        {onCreateTrimester && (
          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary btn-responsive"
              onClick={onCreateTrimester}
            >
              <span className="mobile-only">Add</span>
              <span className="tablet-up">Add Trimester</span>
            </button>
          </div>
        )}
      </div>
      
      {/* Mobile-first responsive layout */}
      <div className="responsive-grid responsive-gap">
        {trimesters.map((trimester) => (
          <div key={trimester.id} className="trimester-card">
            {/* Mobile card layout */}
            <div className="mobile-only">
              <div className="card-compact">
                <div className="card-header">
                  <div className="card-title">
                    <span className="heading-md">{trimester.year} {trimester.trimester_code}</span>
                    {getStatusBadge(trimester.status)}
                  </div>
                  <div className="card-actions">
                    {onEditTrimester && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onEditTrimester(trimester)}
                        aria-label={`Edit ${trimester.year} ${trimester.trimester_code}`}
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={deletingId === trimester.id}
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(trimester)}
                      aria-label={`Delete ${trimester.year} ${trimester.trimester_code}`}
                    >
                      {deletingId === trimester.id ? (
                        <LoadingSpinner size="small" />
                      ) : (
                        'Delete'
                      )}
                    </button>
                  </div>
                </div>
                <div className="card-content">
                  <div className="cost-summary">
                    <div className="cost-item">
                      <span className="cost-label">Gas:</span>
                      <span className="cost-value">{formatCurrency(trimester.gas_cost)}</span>
                    </div>
                    <div className="cost-item">
                      <span className="cost-label">Water Heater:</span>
                      <span className="cost-value">{formatCurrency(trimester.water_heater_cost)}</span>
                    </div>
                    <div className="cost-item cost-total">
                      <span className="cost-label">Total:</span>
                      <span className="cost-value">{formatCurrency((parseFloat(trimester.gas_cost) + parseFloat(trimester.water_heater_cost)).toString())}</span>
                    </div>
                  </div>
                  <div className="card-meta">
                    <span className="text-content-secondary text-body-sm">
                      Created: {new Date(trimester.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tablet+ table layout */}
            <div className="tablet-up">
              <div className="table-row">
                <div className="table-cell">
                  <div className="cell-content">
                    <div className="cell-title">
                      <span className="heading-sm">{trimester.year} {trimester.trimester_code}</span>
                      {getStatusBadge(trimester.status)}
                    </div>
                    <div className="cell-subtitle text-content-secondary">
                      Created: {new Date(trimester.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="table-cell">
                  <div className="cost-grid">
                    <span className="text-body-sm text-content-secondary">Gas: {formatCurrency(trimester.gas_cost)}</span>
                    <span className="text-body-sm text-content-secondary">Water: {formatCurrency(trimester.water_heater_cost)}</span>
                    <span className="text-heading-sm">Total: {formatCurrency((parseFloat(trimester.gas_cost) + parseFloat(trimester.water_heater_cost)).toString())}</span>
                  </div>
                </div>
                <div className="table-cell">
                  <div className="table-actions">
                    {onEditTrimester && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onEditTrimester(trimester)}
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={deletingId === trimester.id}
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(trimester)}
                    >
                      {deletingId === trimester.id ? (
                        <LoadingSpinner size="small" />
                      ) : (
                        'Delete'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {remove.error && (
        <div className="px-4 py-3">
          <ErrorDisplay error={remove.error} />
        </div>
      )}
    </div>
  );
};
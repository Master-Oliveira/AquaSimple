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
    const statusStyles = {
      draft: 'bg-gray-100 text-gray-800',
      active: 'bg-green-100 text-green-800',
      finalized: 'bg-blue-100 text-blue-800',
      archived: 'bg-yellow-100 text-yellow-800',
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[status as keyof typeof statusStyles] || statusStyles.draft}`}>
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
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Trimesters
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Manage trimester periods and associated costs.
          </p>
        </div>
        {onCreateTrimester && (
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            onClick={onCreateTrimester}
          >
            Add Trimester
          </button>
        )}
      </div>
      
      <ul className="divide-y divide-gray-200">
        {trimesters.map((trimester) => (
          <li key={trimester.id}>
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center space-x-3">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {trimester.year} {trimester.trimester_code}
                    </p>
                    {getStatusBadge(trimester.status)}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 space-x-4">
                    <span>
                      Gas: {formatCurrency(trimester.gas_cost)}
                    </span>
                    <span>
                      Water Heater: {formatCurrency(trimester.water_heater_cost)}
                    </span>
                    <span>
                      Total: {formatCurrency((parseFloat(trimester.gas_cost) + parseFloat(trimester.water_heater_cost)).toString())}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    Created: {new Date(trimester.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {onEditTrimester && (
                  <button
                    type="button"
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    onClick={() => onEditTrimester(trimester)}
                  >
                    Edit
                  </button>
                )}
                
                <button
                  type="button"
                  disabled={deletingId === trimester.id}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
          </li>
        ))}
      </ul>
      
      {remove.error && (
        <div className="px-4 py-3">
          <ErrorDisplay error={remove.error} />
        </div>
      )}
    </div>
  );
};
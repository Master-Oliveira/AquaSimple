import React, { useState } from 'react';
import { TrimesterRecord, TrimesterRecordCreate, TrimesterRecordUpdate } from '../services/types';
import { useTrimesterOperations } from '../services/hooks';
import { LoadingSpinner, ErrorDisplay } from './common';

export interface TrimesterFormProps {
  trimester?: TrimesterRecord;
  onSuccess?: (trimester: TrimesterRecord) => void;
  onCancel?: () => void;
}

export const TrimesterForm: React.FC<TrimesterFormProps> = ({
  trimester,
  onSuccess,
  onCancel
}) => {
  const isEditing = !!trimester;
  const { create, update } = useTrimesterOperations();
  
  const [formData, setFormData] = useState({
    year: trimester?.year || new Date().getFullYear(),
    trimester_code: trimester?.trimester_code || 'T1' as 'T1' | 'T2' | 'T3',
    gas_cost: trimester?.gas_cost || '',
    water_heater_cost: trimester?.water_heater_cost || '',
    status: trimester?.status || 'draft' as const
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.year || formData.year < 2020) {
      newErrors.year = 'Year must be 2020 or later';
    }

    if (!formData.gas_cost) {
      newErrors.gas_cost = 'Gas cost is required';
    } else if (parseFloat(formData.gas_cost) < 0) {
      newErrors.gas_cost = 'Gas cost must be positive';
    }

    if (!formData.water_heater_cost) {
      newErrors.water_heater_cost = 'Water heater cost is required';
    } else if (parseFloat(formData.water_heater_cost) < 0) {
      newErrors.water_heater_cost = 'Water heater cost must be positive';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      let result;
      
      if (isEditing && trimester) {
        const updateData: TrimesterRecordUpdate = {};
        if (formData.year !== trimester.year) updateData.year = formData.year;
        if (formData.trimester_code !== trimester.trimester_code) updateData.trimester_code = formData.trimester_code;
        if (formData.gas_cost !== trimester.gas_cost) updateData.gas_cost = formData.gas_cost;
        if (formData.water_heater_cost !== trimester.water_heater_cost) updateData.water_heater_cost = formData.water_heater_cost;
        if (formData.status !== trimester.status) updateData.status = formData.status;
        
        result = await update.execute(trimester.id, updateData);
      } else {
        const createData: TrimesterRecordCreate = {
          year: formData.year,
          trimester_code: formData.trimester_code,
          gas_cost: formData.gas_cost,
          water_heater_cost: formData.water_heater_cost,
        };
        
        result = await create.execute(createData);
      }

      if (result && onSuccess) {
        onSuccess(result);
      }
    } catch (error) {
      // Error is handled by the hook
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const currentError = create.error || update.error;
  const isLoading = create.loading || update.loading;

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          {isEditing ? 'Edit Trimester' : 'Create New Trimester'}
        </h3>

        {currentError && (
          <ErrorDisplay error={currentError} className="mb-4" />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                Year
              </label>
              <input
                type="number"
                id="year"
                value={formData.year}
                onChange={(e) => handleInputChange('year', parseInt(e.target.value) || '')}
                className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.year ? 'border-red-300' : ''}`}
                min="2020"
                required
              />
              {errors.year && (
                <p className="mt-1 text-sm text-red-600">{errors.year}</p>
              )}
            </div>

            <div>
              <label htmlFor="trimester_code" className="block text-sm font-medium text-gray-700">
                Trimester
              </label>
              <select
                id="trimester_code"
                value={formData.trimester_code}
                onChange={(e) => handleInputChange('trimester_code', e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                required
              >
                <option value="T1">T1 (Jan-Apr)</option>
                <option value="T2">T2 (May-Aug)</option>
                <option value="T3">T3 (Sep-Dec)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gas_cost" className="block text-sm font-medium text-gray-700">
                Gas Cost ($)
              </label>
              <input
                type="number"
                id="gas_cost"
                step="0.01"
                value={formData.gas_cost}
                onChange={(e) => handleInputChange('gas_cost', e.target.value)}
                className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.gas_cost ? 'border-red-300' : ''}`}
                placeholder="0.00"
                required
              />
              {errors.gas_cost && (
                <p className="mt-1 text-sm text-red-600">{errors.gas_cost}</p>
              )}
            </div>

            <div>
              <label htmlFor="water_heater_cost" className="block text-sm font-medium text-gray-700">
                Water Heater Cost ($)
              </label>
              <input
                type="number"
                id="water_heater_cost"
                step="0.01"
                value={formData.water_heater_cost}
                onChange={(e) => handleInputChange('water_heater_cost', e.target.value)}
                className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.water_heater_cost ? 'border-red-300' : ''}`}
                placeholder="0.00"
                required
              />
              {errors.water_heater_cost && (
                <p className="mt-1 text-sm text-red-600">{errors.water_heater_cost}</p>
              )}
            </div>
          </div>

          {isEditing && (
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="finalized">Finalized</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
            
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <LoadingSpinner size="small" />
              ) : (
                isEditing ? 'Update Trimester' : 'Create Trimester'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
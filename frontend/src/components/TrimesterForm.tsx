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
    <div className="card">
      <div className="card-header">
        <h3 className="heading-lg">
          {isEditing ? 'Edit Trimester' : 'Create New Trimester'}
        </h3>
      </div>

      <div className="card-content">
        {currentError && (
          <ErrorDisplay error={currentError} className="mb-4" />
        )}

        <form onSubmit={handleSubmit} className="form responsive-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="year" className="form-label">
                Year
              </label>
              <input
                type="number"
                id="year"
                value={formData.year}
                onChange={(e) => handleInputChange('year', parseInt(e.target.value) || '')}
                className={`form-input ${errors.year ? 'form-input-error' : ''}`}
                min="2020"
                required
              />
              {errors.year && (
                <div className="form-error" role="alert">{errors.year}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="trimester_code" className="form-label">
                Trimester
              </label>
              <select
                id="trimester_code"
                value={formData.trimester_code}
                onChange={(e) => handleInputChange('trimester_code', e.target.value)}
                className="form-select"
                required
              >
                <option value="T1">T1 (Jan-Apr)</option>
                <option value="T2">T2 (May-Aug)</option>
                <option value="T3">T3 (Sep-Dec)</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="gas_cost" className="form-label">
                Gas Cost ($)
              </label>
              <input
                type="number"
                id="gas_cost"
                step="0.01"
                value={formData.gas_cost}
                onChange={(e) => handleInputChange('gas_cost', e.target.value)}
                className={`form-input ${errors.gas_cost ? 'form-input-error' : ''}`}
                placeholder="0.00"
                required
              />
              {errors.gas_cost && (
                <div className="form-error" role="alert">{errors.gas_cost}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="water_heater_cost" className="form-label">
                Water Heater Cost ($)
              </label>
              <input
                type="number"
                id="water_heater_cost"
                step="0.01"
                value={formData.water_heater_cost}
                onChange={(e) => handleInputChange('water_heater_cost', e.target.value)}
                className={`form-input ${errors.water_heater_cost ? 'form-input-error' : ''}`}
                placeholder="0.00"
                required
              />
              {errors.water_heater_cost && (
                <div className="form-error" role="alert">{errors.water_heater_cost}</div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="form-group">
              <label htmlFor="status" className="form-label">
                Status
              </label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="form-select"
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="finalized">Finalized</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          )}

          <div className="form-actions">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary btn-responsive"
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
            
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary btn-responsive"
            >
              {isLoading ? (
                <LoadingSpinner size="small" />
              ) : (
                <>
                  <span className="mobile-only">
                    {isEditing ? 'Update' : 'Create'}
                  </span>
                  <span className="tablet-up">
                    {isEditing ? 'Update Trimester' : 'Create Trimester'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
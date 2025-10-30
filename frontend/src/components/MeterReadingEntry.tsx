import React, { useState } from 'react';
import { MeterReading, MeterReadingCreate, MeterReadingUpdate, Apartment, TrimesterRecord } from '../services/types';
import { useMeterReadingOperations, useApartments } from '../services/hooks';
import { LoadingSpinner, ErrorDisplay } from './common';

export interface MeterReadingEntryProps {
  trimester: TrimesterRecord;
  apartment?: Apartment;
  meterReading?: MeterReading;
  onSuccess?: (meterReading: MeterReading) => void;
  onCancel?: () => void;
}

export const MeterReadingEntry: React.FC<MeterReadingEntryProps> = ({
  trimester,
  apartment,
  meterReading,
  onSuccess,
  onCancel
}) => {
  const isEditing = !!meterReading;
  const { create, update } = useMeterReadingOperations();
  const { data: apartments } = useApartments();
  
  const [formData, setFormData] = useState({
    apartment_id: meterReading?.apartment_id || apartment?.id || '',
    reading_value: meterReading?.reading_value || '',
    entered_by: meterReading?.entered_by || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.apartment_id) {
      newErrors.apartment_id = 'Please select an apartment';
    }

    if (!formData.reading_value) {
      newErrors.reading_value = 'Meter reading is required';
    } else if (!/^\d+(\.\d{1,3})?$/.test(formData.reading_value)) {
      newErrors.reading_value = 'Please enter a valid meter reading (up to 3 decimal places)';
    } else if (parseFloat(formData.reading_value) < 0) {
      newErrors.reading_value = 'Meter reading must be non-negative';
    }

    if (!formData.entered_by.trim()) {
      newErrors.entered_by = 'Please enter who recorded this reading';
    } else if (formData.entered_by.length > 100) {
      newErrors.entered_by = 'Name must be 100 characters or less';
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
      
      if (isEditing && meterReading) {
        const updateData: MeterReadingUpdate = {};
        if (formData.reading_value !== meterReading.reading_value) updateData.reading_value = formData.reading_value;
        if (formData.entered_by !== meterReading.entered_by) updateData.entered_by = formData.entered_by;
        
        result = await update.execute(meterReading.id, updateData);
      } else {
        const createData: MeterReadingCreate = {
          trimester_id: trimester.id,
          apartment_id: parseInt(formData.apartment_id.toString()),
          reading_value: formData.reading_value,
          entered_by: formData.entered_by,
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

  const selectedApartment = apartments?.find(apt => apt.id === parseInt(formData.apartment_id.toString()));

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="heading-lg">
          {isEditing ? 'Edit Meter Reading' : 'Enter Meter Reading'}
        </h3>
      </div>

      <div className="card-content">
        <div className="info-panel">
          <div className="info-item">
            <span className="info-label">Trimester:</span>
            <span className="info-value">{trimester.year} {trimester.trimester_code}</span>
          </div>
          <div className="info-description">
            Enter the water meter reading for the selected apartment
          </div>
        </div>

        {currentError && (
          <ErrorDisplay error={currentError} className="mb-4" />
        )}

        <form onSubmit={handleSubmit} className="form responsive-form">
          {!apartment && (
            <div className="form-group">
              <label htmlFor="apartment_id" className="form-label required">
                Apartment
              </label>
              <select
                id="apartment_id"
                value={formData.apartment_id}
                onChange={(e) => handleInputChange('apartment_id', e.target.value)}
                className={`form-select ${errors.apartment_id ? 'form-input-error' : ''}`}
                disabled={isEditing}
                required
              >
                <option value="">Select an apartment...</option>
                {apartments?.filter(apt => apt.active).map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {apt.display_name}
                  </option>
                ))}
              </select>
              {errors.apartment_id && (
                <div className="form-error" role="alert">{errors.apartment_id}</div>
              )}
            </div>
          )}

          {(apartment || selectedApartment) && (
            <div className="info-panel info-panel-secondary">
              <div className="info-item">
                <span className="info-label">Recording for:</span>
                <span className="info-value">{apartment?.display_name || selectedApartment?.display_name}</span>
              </div>
              {(apartment?.contact_email || selectedApartment?.contact_email) && (
                <div className="info-item">
                  <span className="info-label">Contact:</span>
                  <span className="info-value">{apartment?.contact_email || selectedApartment?.contact_email}</span>
                </div>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="reading_value" className="form-label required">
              Meter Reading
            </label>
            <input
              type="number"
              id="reading_value"
              step="0.001"
              value={formData.reading_value}
              onChange={(e) => handleInputChange('reading_value', e.target.value)}
              className={`form-input ${errors.reading_value ? 'form-input-error' : ''}`}
              placeholder="e.g., 1234.567"
              required
            />
            {errors.reading_value && (
              <div className="form-error" role="alert">{errors.reading_value}</div>
            )}
            <div className="form-help">
              Enter the current water meter reading (up to 3 decimal places)
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="entered_by" className="form-label required">
              Entered By
            </label>
            <input
              type="text"
              id="entered_by"
              value={formData.entered_by}
              onChange={(e) => handleInputChange('entered_by', e.target.value)}
              className={`form-input ${errors.entered_by ? 'form-input-error' : ''}`}
              placeholder="Your name or initials"
              maxLength={100}
              required
            />
            {errors.entered_by && (
              <div className="form-error" role="alert">{errors.entered_by}</div>
            )}
            <div className="form-help">
              Name or initials of the person recording this reading
            </div>
          </div>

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
                    {isEditing ? 'Update' : 'Save'}
                  </span>
                  <span className="tablet-up">
                    {isEditing ? 'Update Reading' : 'Save Reading'}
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
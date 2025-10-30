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
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          {isEditing ? 'Edit Meter Reading' : 'Enter Meter Reading'}
        </h3>

        <div className="mb-4 p-4 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-900">
            <strong>Trimester:</strong> {trimester.year} {trimester.trimester_code}
          </p>
          <p className="text-sm text-blue-700 mt-1">
            Enter the water meter reading for the selected apartment
          </p>
        </div>

        {currentError && (
          <ErrorDisplay error={currentError} className="mb-4" />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!apartment && (
            <div>
              <label htmlFor="apartment_id" className="block text-sm font-medium text-gray-700">
                Apartment *
              </label>
              <select
                id="apartment_id"
                value={formData.apartment_id}
                onChange={(e) => handleInputChange('apartment_id', e.target.value)}
                className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.apartment_id ? 'border-red-300' : ''}`}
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
                <p className="mt-1 text-sm text-red-600">{errors.apartment_id}</p>
              )}
            </div>
          )}

          {(apartment || selectedApartment) && (
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="text-sm font-medium text-gray-900">
                Recording for: {apartment?.display_name || selectedApartment?.display_name}
              </p>
              {(apartment?.contact_email || selectedApartment?.contact_email) && (
                <p className="text-sm text-gray-600">
                  Contact: {apartment?.contact_email || selectedApartment?.contact_email}
                </p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="reading_value" className="block text-sm font-medium text-gray-700">
              Meter Reading *
            </label>
            <input
              type="number"
              id="reading_value"
              step="0.001"
              value={formData.reading_value}
              onChange={(e) => handleInputChange('reading_value', e.target.value)}
              className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.reading_value ? 'border-red-300' : ''}`}
              placeholder="e.g., 1234.567"
              required
            />
            {errors.reading_value && (
              <p className="mt-1 text-sm text-red-600">{errors.reading_value}</p>
            )}
            <p className="mt-1 text-sm text-gray-500">
              Enter the current water meter reading (up to 3 decimal places)
            </p>
          </div>

          <div>
            <label htmlFor="entered_by" className="block text-sm font-medium text-gray-700">
              Entered By *
            </label>
            <input
              type="text"
              id="entered_by"
              value={formData.entered_by}
              onChange={(e) => handleInputChange('entered_by', e.target.value)}
              className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.entered_by ? 'border-red-300' : ''}`}
              placeholder="Your name or initials"
              maxLength={100}
              required
            />
            {errors.entered_by && (
              <p className="mt-1 text-sm text-red-600">{errors.entered_by}</p>
            )}
            <p className="mt-1 text-sm text-gray-500">
              Name or initials of the person recording this reading
            </p>
          </div>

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
                isEditing ? 'Update Reading' : 'Save Reading'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
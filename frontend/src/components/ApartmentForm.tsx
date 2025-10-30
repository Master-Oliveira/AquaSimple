import React, { useState } from 'react';
import { Apartment, ApartmentCreate, ApartmentUpdate } from '../services/types';
import { useApartmentOperations } from '../services/hooks';
import { LoadingSpinner, ErrorDisplay } from './common';

export interface ApartmentFormProps {
  apartment?: Apartment;
  onSuccess?: (apartment: Apartment) => void;
  onCancel?: () => void;
}

export const ApartmentForm: React.FC<ApartmentFormProps> = ({
  apartment,
  onSuccess,
  onCancel
}) => {
  const isEditing = !!apartment;
  const { create, update } = useApartmentOperations();
  
  const [formData, setFormData] = useState({
    display_name: apartment?.display_name || '',
    contact_email: apartment?.contact_email || '',
    active: apartment?.active ?? true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.display_name.trim()) {
      newErrors.display_name = 'Display name is required';
    } else if (formData.display_name.length > 100) {
      newErrors.display_name = 'Display name must be 100 characters or less';
    }

    if (formData.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact_email)) {
      newErrors.contact_email = 'Please enter a valid email address';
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
      
      if (isEditing && apartment) {
        const updateData: ApartmentUpdate = {};
        if (formData.display_name !== apartment.display_name) {
          updateData.display_name = formData.display_name;
        }
        if (formData.contact_email !== apartment.contact_email) {
          updateData.contact_email = formData.contact_email;
        }
        if (formData.active !== apartment.active) {
          updateData.active = formData.active;
        }
        
        result = await update.execute(apartment.id, updateData);
      } else {
        const createData: ApartmentCreate = {
          display_name: formData.display_name,
          active: formData.active,
        };
        
        if (formData.contact_email) {
          createData.contact_email = formData.contact_email;
        }
        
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
          {isEditing ? 'Edit Apartment' : 'Add New Apartment'}
        </h3>

        {currentError && (
          <ErrorDisplay error={currentError} className="mb-4" />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="display_name" className="block text-sm font-medium text-gray-700">
              Display Name *
            </label>
            <input
              type="text"
              id="display_name"
              value={formData.display_name}
              onChange={(e) => handleInputChange('display_name', e.target.value)}
              className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.display_name ? 'border-red-300' : ''}`}
              placeholder="e.g., Apartment 1A, Unit 205, etc."
              maxLength={100}
              required
            />
            {errors.display_name && (
              <p className="mt-1 text-sm text-red-600">{errors.display_name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact_email" className="block text-sm font-medium text-gray-700">
              Contact Email
            </label>
            <input
              type="email"
              id="contact_email"
              value={formData.contact_email}
              onChange={(e) => handleInputChange('contact_email', e.target.value)}
              className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.contact_email ? 'border-red-300' : ''}`}
              placeholder="tenant@example.com"
            />
            {errors.contact_email && (
              <p className="mt-1 text-sm text-red-600">{errors.contact_email}</p>
            )}
            <p className="mt-1 text-sm text-gray-500">
              Optional: Contact email for notifications and reports
            </p>
          </div>

          <div className="flex items-center">
            <input
              id="active"
              type="checkbox"
              checked={formData.active}
              onChange={(e) => handleInputChange('active', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="active" className="ml-2 block text-sm text-gray-900">
              Active apartment
            </label>
          </div>
          <p className="text-sm text-gray-500">
            Inactive apartments will be excluded from meter reading entry and cost allocation
          </p>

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
                isEditing ? 'Update Apartment' : 'Add Apartment'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
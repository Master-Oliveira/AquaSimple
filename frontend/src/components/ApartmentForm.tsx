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
    <div className="container py-6">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">
            {isEditing ? 'Edit Apartment' : 'Add New Apartment'}
          </h1>
        </div>

        <div className="card-body">
          {currentError && (
            <div className="mb-6">
              <ErrorDisplay error={currentError} />
            </div>
          )}

          <form id="apartment-form" onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label form-label-required" htmlFor="display_name">
                Display Name
              </label>
              <input
                type="text"
                id="display_name"
                value={formData.display_name}
                onChange={(e) => handleInputChange('display_name', e.target.value)}
                className={`form-input ${errors.display_name ? 'form-group-error' : ''}`}
                placeholder="e.g., Apartment 1A, Unit 205, etc."
                maxLength={100}
                required
              />
              {errors.display_name && (
                <div className="form-error">{errors.display_name}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label form-label-optional" htmlFor="contact_email">
                Contact Email
              </label>
              <input
                type="email"
                id="contact_email"
                value={formData.contact_email}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                className={`form-input ${errors.contact_email ? 'form-group-error' : ''}`}
                placeholder="tenant@example.com"
              />
              {errors.contact_email && (
                <div className="form-error">{errors.contact_email}</div>
              )}
              <div className="form-help">
                Optional: Contact email for notifications and reports
              </div>
            </div>

            <div className="form-group">
              <div className="form-check-item">
                <input
                  id="active"
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => handleInputChange('active', e.target.checked)}
                  className="form-checkbox"
                />
                <label htmlFor="active" className="form-label">
                  Active apartment
                </label>
              </div>
              <div className="form-help">
                Inactive apartments will be excluded from meter reading entry and cost allocation
              </div>
            </div>
          </form>
        </div>

        <div className="card-footer">
          <div className="flex flex-col gap-3 tablet-only desktop-only">
            <div className="flex justify-end gap-3">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="btn btn-secondary"
                  disabled={isLoading}
                >
                  Cancel
                </button>
              )}
              
              <button
                type="submit"
                form="apartment-form"
                disabled={isLoading}
                className="btn btn-primary"
              >
                {isLoading ? (
                  <LoadingSpinner size="small" />
                ) : (
                  isEditing ? 'Update Apartment' : 'Add Apartment'
                )}
              </button>
            </div>
          </div>

          {/* Mobile buttons */}
          <div className="mobile-only flex flex-col gap-2">
            <button
              type="submit"
              form="apartment-form"
              disabled={isLoading}
              className="btn btn-primary w-full"
            >
              {isLoading ? (
                <LoadingSpinner size="small" />
              ) : (
                isEditing ? 'Update Apartment' : 'Add Apartment'
              )}
            </button>
            
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary w-full"
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
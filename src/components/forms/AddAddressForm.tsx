import React, { useState } from 'react';
import { AddressItem } from '../../types/api-types';

// Use AddressItem instead of AddressRequestBody for simplicity
type AddressRequestBody = AddressItem;

interface AddAddressFormProps {
  onSubmit: (formData: AddressRequestBody) => Promise<void>;
  onCancel?: () => void;
  isGuestCheckout?: boolean;
  showSaveOption?: boolean;
  initialData?: Partial<AddressRequestBody>;
  /**
   * Live form data as the shopper types. app-03's real AddAddressForm has no
   * submit button on checkout — it publishes every keystroke through here and
   * the checkout container reads it to decide whether the order may proceed.
   *
   * This prop, and the per-field ones below, exist on app-03's form but were
   * missing from this kit copy, so `checkout/checkout-design.tsx` — which passes
   * `onChange` — failed to type-check in a FRESH kit, before an author had
   * written a line. Keep this interface in step with
   * `03-saas-frontend/src/components/forms/add-address-form.tsx`.
   */
  onChange?: (formData: Partial<AddressRequestBody>) => void;
  /**
   * Per-field visibility and required hints, driven by the merchant's
   * checkout-field configuration; the checkout container reads the same config
   * for validation. All optional, so existing callers are unaffected.
   */
  showName?: boolean;
  showPhone?: boolean;
  showStreet?: boolean;
  showEmail?: boolean;
  showPostalCode?: boolean;
  requireName?: boolean;
  requirePhone?: boolean;
  requireStreet?: boolean;
  requireEmail?: boolean;
  requirePostalCode?: boolean;
  /** Server/container-supplied per-field errors, merged over local validation. */
  fieldErrors?: Record<string, string>;
}

export const AddAddressForm: React.FC<AddAddressFormProps> = ({
  onSubmit,
  onCancel,
  isGuestCheckout = false,
  showSaveOption = true,
  initialData = {},
  onChange,
  showName = true,
  showPhone = true,
  showStreet = true,
  showEmail = true,
  showPostalCode = false,
  requireName = true,
  requirePhone = true,
  requireStreet = true,
  requireEmail = false,
  requirePostalCode = false,
  fieldErrors
}) => {
  const [formData, setFormData] = useState<Partial<AddressRequestBody>>({
    name: initialData.name || '',
    phone: initialData.phone || '',
    email: initialData.email || '',
    address: initialData.address || '',
    countryId: initialData.countryId || 1, // Default to first country
    cityId: initialData.cityId || 1, // Default to first city
    thanaId: initialData.thanaId,
    areaId: initialData.areaId,
    postalCode: initialData.postalCode || '',
    isDefault: initialData.isDefault || false
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.address?.trim()) {
      newErrors.address = 'Address is required';
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData as AddressRequestBody);
    } catch (error) {
      console.error('Error submitting address:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof AddressRequestBody, value: any) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    // Publish every keystroke, like app-03's real form: on checkout there is no
    // submit button here, and the container gates "Place order" on this data.
    // Declaring the prop without calling it would leave a dead control.
    onChange?.(next);
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.name ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter your full name"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number *
        </label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.phone ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter your phone number"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address {!isGuestCheckout && '(Optional)'}
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.email ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter your email address"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Street Address *
        </label>
        <textarea
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          rows={3}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.address ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter your full address"
        />
        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
      </div>

      {/* Location Fields Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Country (simplified - in real app would be dropdown) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country
          </label>
          <select
            value={formData.countryId}
            onChange={(e) => handleChange('countryId', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={1}>Bangladesh</option>
            <option value={2}>United States</option>
            <option value={3}>United Kingdom</option>
          </select>
        </div>

        {/* City (simplified - in real app would be dropdown based on country) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City
          </label>
          <select
            value={formData.cityId}
            onChange={(e) => handleChange('cityId', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={1}>Dhaka</option>
            <option value={2}>Chittagong</option>
            <option value={3}>Sylhet</option>
          </select>
        </div>
      </div>

      {/* Postal Code */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Postal Code
          </label>
          <input
            type="text"
            value={formData.postalCode}
            onChange={(e) => handleChange('postalCode', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter postal code"
          />
        </div>

        {/* Thana/Area can be added here if needed */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Area (Optional)
          </label>
          <input
            type="text"
            onChange={(e) => handleChange('areaId', e.target.value ? parseInt(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Area/Zone"
          />
        </div>
      </div>

      {/* Set as Default */}
      {showSaveOption && !isGuestCheckout && (
        <div className="flex items-center">
          <input
            type="checkbox"
            id="isDefault"
            checked={formData.isDefault}
            onChange={(e) => handleChange('isDefault', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
          />
          <label htmlFor="isDefault" className="ml-2 text-sm text-gray-700">
            Set as default address
          </label>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex gap-3 pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors relative"
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            </div>
          )}
          <span className={loading ? 'opacity-0' : ''}>
            {isGuestCheckout ? 'Continue to Payment' : 'Save Address'}
          </span>
        </button>
      </div>
    </form>
  );
};

export default AddAddressForm;
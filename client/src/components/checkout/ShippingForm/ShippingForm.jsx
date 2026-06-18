import Input from '../../common/Input/Input';
import { validateForm, validateRequired, validatePhone } from '../../../utils/validateForm';
import { useState } from 'react';

const ShippingForm = ({ data, onChange }) => {
  const [errors, setErrors] = useState({});

  const fields = [
    { name: 'name', label: 'Full Name', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
    { name: 'address', label: 'Street Address', required: true },
    { name: 'city', label: 'City', required: true },
    { name: 'state', label: 'State/Province', required: true },
    { name: 'zipCode', label: 'ZIP Code', required: true },
    { name: 'country', label: 'Country', required: true },
  ];

  const validate = () => {
    const fieldRules = {};
    fields.forEach((f) => {
      fieldRules[f.name] = { value: data[f.name] || '', rules: ['required'] };
    });
    fieldRules.phone = { value: data.phone || '', rules: ['required', 'phone'] };
    fieldRules.email = { value: data.email || '', rules: ['required', 'email'] };
    const errs = validateForm(fieldRules);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Shipping Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        {fields.map((f) => (
          <Input
            key={f.name}
            label={f.label}
            name={f.name}
            type={f.type || 'text'}
            value={data[f.name] || ''}
            onChange={(e) => onChange({ [f.name]: e.target.value })}
            error={errors[f.name]}
            required={f.required}
          />
        ))}
      </div>
    </div>
  );
};

export default ShippingForm;
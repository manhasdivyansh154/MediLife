import React from 'react';
import { FormField } from './FormField';
import './forms.css';

export const SelectInput = ({
  label,
  required,
  error,
  hint,
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  ...props
}) => {
  return (
    <FormField label={label} required={required} error={error} hint={hint}>
      <div className="form-input-container">
        <select
          className={`form-control-select ${error ? 'is-invalid' : ''}`}
          value={value}
          onChange={onChange}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const val = typeof opt === 'object' ? opt.value : opt;
            const labelText = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={val} value={val}>
                {labelText}
              </option>
            );
          })}
        </select>
      </div>
    </FormField>
  );
};

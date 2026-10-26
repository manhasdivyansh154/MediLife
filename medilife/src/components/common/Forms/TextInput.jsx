import React from 'react';
import { FormField } from './FormField';
import './forms.css';

export const TextInput = ({
  label,
  required,
  error,
  hint,
  icon: Icon,
  type = 'text',
  value,
  onChange,
  placeholder,
  suffixAction,
  ...props
}) => {
  return (
    <FormField label={label} required={required} error={error} hint={hint}>
      <div className="form-input-container">
        {Icon && (
          <span className="form-input-icon">
            <Icon size={17} />
          </span>
        )}
        <input
          type={type}
          className={`form-control-input ${Icon ? 'has-icon' : ''} ${error ? 'is-invalid' : ''}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          {...props}
        />
        {suffixAction && (
          <div className="form-input-suffix-btn">
            {suffixAction}
          </div>
        )}
      </div>
    </FormField>
  );
};

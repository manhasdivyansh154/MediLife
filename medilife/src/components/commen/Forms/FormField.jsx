import React from 'react';
import { AlertCircle } from 'lucide-react';
import './forms.css';

export const FormField = ({ label, required, error, hint, children }) => {
  return (
    <div className="form-field-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="form-required-star">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <span className="form-hint-text">{hint}</span>}
      {error && (
        <span className="form-error-text">
          <AlertCircle size={12} />
          {error}
        </span>
      )}
    </div>
  );
};

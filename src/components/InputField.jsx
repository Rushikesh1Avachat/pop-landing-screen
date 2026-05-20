import React from 'react';

const InputField = ({ label, name, type = 'text', placeholder, value, onChange, error, required }) => {
  return (
    <div className="form-group">
      <label>
        {label}
        {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ borderColor: error ? 'var(--error-red)' : '' }}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default InputField;

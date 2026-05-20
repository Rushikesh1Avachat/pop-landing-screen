import React from 'react';

const Button = ({ children, variant = 'primary', onClick, type = 'button', style, ...props }) => {
  const btnClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  return (
    <button
      type={type}
      className={`btn ${btnClass}`}
      onClick={onClick}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

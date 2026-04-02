import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  icon: Icon, 
  onClick, 
  disabled = false,
  className = '',
  type = 'button'
}) => {
  const baseClass = 'btn';
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  const disabledClass = disabled ? 'btn-disabled' : '';
  
  return (
    <button 
      type={type}
      className={`${baseClass} ${variantClass} ${disabledClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      {Icon && <Icon size={18} />}
    </button>
  );
};

export default Button;

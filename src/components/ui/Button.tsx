import React, { ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isFullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isFullWidth = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  const baseClasses = 'font-medium rounded-full transition-all duration-300 focus:outline-none flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-[#007BFF] hover:bg-[#0056b3] text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    outline: 'border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF] hover:text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };
  
  const sizeClasses = {
    sm: 'text-xs py-1 px-3',
    md: 'text-sm py-2 px-5',
    lg: 'text-base py-3 px-7',
  };
  
  const fullWidthClass = isFullWidth ? 'w-full' : '';
  
  const buttonContent = (
    <>
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </>
  );
  
  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidthClass} ${className}`}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;

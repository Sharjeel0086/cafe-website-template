import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "rounded-full font-medium transition-all duration-300 ease-out flex items-center justify-center";
  
  const variants = {
    primary: "bg-brand-green text-white hover:bg-brand-darkGreen shadow-lg hover:shadow-brand-green/30 hover:-translate-y-1",
    outline: "border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white hover:shadow-md",
    ghost: "bg-transparent text-gray-600 hover:text-brand-green"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg font-semibold"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
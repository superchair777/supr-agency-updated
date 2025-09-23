import React, { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', ...props }) => {
  const baseClasses = "w-full font-semibold text-sm px-5 py-3 text-center transition-colors uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "text-white bg-black hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 disabled:bg-gray-300 disabled:text-gray-500",
    secondary: "text-black bg-transparent border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200",
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

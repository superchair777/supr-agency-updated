import React, { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label: React.ReactNode;
  children: React.ReactNode;
}

const Select: React.FC<SelectProps> = ({ error, className, label, id, children, ...props }) => {
  const baseClasses = "block w-full px-1 py-2 text-sm bg-transparent text-gray-900 border-0 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-black transition-colors";
  const errorClasses = "border-red-500 text-red-600 focus:border-red-500";
  
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-serif text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <select 
          id={id}
          className={`${baseClasses} ${error ? errorClasses : ''} ${props.value ? 'text-gray-900' : 'text-gray-400'} ${className || ''}`}
          {...props}
        >
          {children}
        </select>
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default Select;

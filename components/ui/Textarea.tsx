import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label: React.ReactNode;
}

const Textarea: React.FC<TextareaProps> = ({ error, className, label, id, ...props }) => {
  const baseClasses = "block w-full px-1 py-2 text-sm bg-transparent text-gray-900 border-0 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-black transition-colors resize-none";
  const errorClasses = "border-red-500 text-red-600 focus:border-red-500";
  
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-serif text-gray-700 mb-2">
        {label}
      </label>
      <textarea 
        id={id}
        className={`${baseClasses} ${error ? errorClasses : 'placeholder:text-gray-400'} ${className || ''}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default Textarea;

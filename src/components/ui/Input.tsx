import React, { forwardRef } from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label &&
        <label className="block text-sm font-medium text-slate-700 mb-1">
            {label}
          </label>
        }
        <input
          ref={ref}
          className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 transition-colors
            ${error ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300'}
            ${className}`}
          {...props} />
        
        {error && <p className="mt-1 text-sm text-rose-500">{error}</p>}
      </div>);

  }
);
Input.displayName = 'Input';
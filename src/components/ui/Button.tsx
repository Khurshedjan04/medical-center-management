import React, { forwardRef } from 'react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
  { className = '', variant = 'primary', size = 'md', children, ...props },
  ref) =>
  {
    const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    const variants = {
      primary:
      'bg-medical-700 text-white hover:bg-medical-800 focus:ring-medical-500',
      secondary:
      'bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500',
      outline:
      'border border-slate-300 bg-transparent hover:bg-slate-50 text-slate-700 focus:ring-slate-500',
      ghost:
      'bg-transparent hover:bg-slate-100 text-slate-700 focus:ring-slate-500',
      danger: 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500'
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    };
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}>
        
        {children}
      </button>);

  }
);
Button.displayName = 'Button';
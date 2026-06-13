import React from 'react';
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
  className?: string;
}
export const Badge = ({
  children,
  variant = 'default',
  className = ''
}: BadgeProps) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-rose-100 text-rose-700',
    info: 'bg-blue-100 text-blue-700',
    outline: 'bg-transparent border border-slate-200 text-slate-600'
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      
      {children}
    </span>);

};
export const SeverityBadge = ({ severity }: {severity: string;}) => {
  const map: Record<string, BadgeProps['variant']> = {
    Mild: 'info',
    Moderate: 'warning',
    Severe: 'danger',
    Critical: 'danger'
  };
  return <Badge variant={map[severity] || 'default'}>{severity}</Badge>;
};
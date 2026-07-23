import React from 'react';

const DOT_COLORS = {
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  primary: 'bg-brand',
  neutral: 'bg-slate-400',
};

const TEXT_COLORS = {
  success: 'text-emerald-700',
  warning: 'text-amber-700',
  danger: 'text-red-700',
  primary: 'text-brand-700',
  neutral: 'text-slate-600',
};

const BG_COLORS = {
  success: 'bg-emerald-50',
  warning: 'bg-amber-50',
  danger: 'bg-red-50',
  primary: 'bg-brand-50',
  neutral: 'bg-slate-50',
};

export function Badge({ title, variant = 'primary', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${BG_COLORS[variant]} ${TEXT_COLORS[variant]} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[variant]}`} />
      {title}
    </span>
  );
}

export default Badge;

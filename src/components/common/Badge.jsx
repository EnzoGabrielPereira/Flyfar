import React from 'react';

/**
 * Reusable Badge Component
 * @param {Object} props
 * @param {string} [props.title] - Badge status text
 * @param {'success'|'warning'|'danger'|'primary'|'neutral'} [props.variant='primary'] - Status variant
 * @param {string} [props.className=''] - Custom styling overrides
 */
export function Badge({ title, variant = 'primary', className = '' }) {
  const variantStyles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    danger: 'bg-rose-50 text-rose-700 border-rose-200',
    primary: 'bg-blue-50 text-primary border-blue-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variantStyles[variant] || variantStyles.primary} ${className}`}>
      {title}
    </span>
  );
}

export default Badge;

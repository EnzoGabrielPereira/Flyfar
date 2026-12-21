import React from 'react';

export function Button({
  title,
  children,
  onClick,
  variant = 'primary',
  icon,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-brand/40 px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-brand text-white hover:bg-brand-hover shadow-soft hover:shadow-elevated active:scale-[0.98]',
    light: 'bg-white text-brand hover:bg-indigo-50 shadow-soft active:scale-[0.98]',
    secondary: 'bg-brand-50 text-brand-700 hover:bg-brand-100 active:scale-[0.98]',
    outline: 'border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]',
    ghost: 'text-slate-500 hover:text-slate-700 hover:bg-slate-100 active:scale-[0.98]',
    danger: 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 active:scale-[0.98]',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {icon && <span className="mr-2 inline-flex items-center">{icon}</span>}
      {title || children}
    </button>
  );
}

export default Button;

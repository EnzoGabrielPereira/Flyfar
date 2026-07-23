import React from 'react';

/**
 * Reusable Button Component
 * @param {Object} props
 * @param {string} [props.title] - Button label (optional if children provided)
 * @param {React.ReactNode} [props.children] - Child nodes
 * @param {function} [props.onClick] - Click handler
 * @param {'primary'|'secondary'|'outline'|'ghost'} [props.variant='primary'] - Visual style
 * @param {React.ReactNode} [props.icon] - Optional icon component
 * @param {boolean} [props.disabled=false] - Disabled state
 * @param {string} [props.className=''] - Custom Tailwind classes
 */
export function Button({
  title,
  children,
  onClick,
  variant = 'primary',
  icon,
  disabled = false,
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover focus:ring-primary shadow-sm',
    secondary: 'bg-surface-container text-text-main hover:bg-slate-200 focus:ring-primary',
    outline: 'border border-border text-text-main hover:bg-surface-container focus:ring-primary',
    ghost: 'text-text-muted hover:text-text-main hover:bg-surface-container focus:ring-primary',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {icon && <span className="mr-2 inline-flex items-center">{icon}</span>}
      {title || children}
    </button>
  );
}

export default Button;

import React from 'react';

/**
 * Reusable Card Component
 * @param {Object} props
 * @param {string} [props.title] - Card header title
 * @param {string} [props.subtitle] - Card header subtitle
 * @param {string} [props.description] - Descriptive text
 * @param {string} [props.image] - Optional image URL
 * @param {React.ReactNode} [props.headerAction] - Optional top right action element
 * @param {React.ReactNode} [props.children] - Main card content
 * @param {string} [props.className=''] - Custom styling overrides
 */
export function Card({
  title,
  subtitle,
  description,
  image,
  headerAction,
  children,
  className = '',
}) {
  return (
    <div className={`bg-white rounded-lg border border-border-subtle shadow-sm p-5 transition-shadow hover:shadow-md ${className}`}>
      {image && (
        <div className="mb-4 overflow-hidden rounded-md max-h-48">
          <img src={image} alt={title || 'Card media'} className="w-full h-full object-cover" />
        </div>
      )}

      {(title || subtitle || headerAction) && (
        <div className="flex items-start justify-between mb-3">
          <div>
            {subtitle && <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">{subtitle}</span>}
            {title && <h3 className="text-lg font-semibold text-text-main leading-tight">{title}</h3>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      {description && <p className="text-sm text-text-muted mb-4">{description}</p>}

      {children}
    </div>
  );
}

export default Card;

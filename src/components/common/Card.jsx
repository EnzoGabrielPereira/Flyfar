import React from 'react';

export function Card({
  title,
  subtitle,
  description,
  image,
  headerAction,
  children,
  className = '',
  noPadding = false,
}) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200/60 shadow-card transition-shadow duration-200 hover:shadow-elevated ${noPadding ? '' : 'p-5'} ${className}`}>
      {image && (
        <div className={`overflow-hidden rounded-lg max-h-48 ${noPadding ? 'rounded-t-xl rounded-b-none' : 'mb-4'}`}>
          <img src={image} alt={title || 'Card media'} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )}

      {(title || subtitle || headerAction) && (
        <div className={`flex items-start justify-between ${noPadding ? 'px-5 pt-5' : ''} mb-3`}>
          <div className="min-w-0">
            {subtitle && <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">{subtitle}</span>}
            {title && <h3 className="text-base font-bold text-slate-900 leading-tight">{title}</h3>}
          </div>
          {headerAction && <div className="flex-shrink-0 ml-3">{headerAction}</div>}
        </div>
      )}

      {description && <p className="text-xs text-slate-500 mb-4">{description}</p>}

      {children}
    </div>
  );
}

export default Card;

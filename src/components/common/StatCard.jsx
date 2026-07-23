import React from 'react';

/**
 * Reusable StatCard Component for Dashboard Metrics
 * @param {Object} props
 * @param {string} props.title - Metric title
 * @param {string|number} props.value - Main metric display value
 * @param {string} [props.subtitle] - Secondary caption or description
 * @param {string} [props.trend] - Percentage or change indicator (e.g. '+12.5%')
 * @param {boolean} [props.isPositive=true] - Whether trend is positive
 * @param {React.ReactNode} [props.icon] - Icon indicator
 * @param {string} [props.className=''] - Custom CSS class
 */
export function StatCard({
  title,
  value,
  subtitle,
  trend,
  isPositive = true,
  icon,
  className = '',
}) {
  return (
    <div className={`bg-white rounded-lg border border-border-subtle p-5 shadow-sm transition-all hover:border-primary/30 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-text-muted">{title}</span>
        {icon && (
          <div className="p-2 bg-surface-container rounded-md text-primary">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <div className="text-2xl font-bold text-text-main tracking-tight">{value}</div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-2 text-xs text-text-muted">{subtitle}</p>
      )}
    </div>
  );
}

export default StatCard;

import React from 'react';
import CountUp from '../reactbits/CountUp';

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  isPositive = true,
  icon,
  className = '',
}) {
  // Parse value to find currency prefix, numeric value and decimals
  const parseValue = (val) => {
    if (typeof val === 'number') {
      return { prefix: '', target: val, suffix: '' };
    }
    if (typeof val !== 'string') {
      return { prefix: '', target: 0, suffix: '' };
    }

    // Check for R$ or other prefixes
    const prefixMatch = val.match(/^([^\d\s]+\s*)/);
    const prefix = prefixMatch ? prefixMatch[1] : '';

    // Remove prefix and any non-numeric formatting except dots/commas
    const cleanNumStr = val.replace(/^([^\d\s]+\s*)/, '').replace(/\s/g, '');
    
    // For Brazilian Real style: e.g. 21.400,00 -> replace dot with empty, comma with dot
    let numericValue = 0;
    if (cleanNumStr.includes(',') && cleanNumStr.includes('.')) {
      numericValue = parseFloat(cleanNumStr.replace(/\./g, '').replace(/,/g, '.'));
    } else if (cleanNumStr.includes(',')) {
      numericValue = parseFloat(cleanNumStr.replace(/,/g, '.'));
    } else {
      numericValue = parseFloat(cleanNumStr) || 0;
    }

    // Suffix (if any decimals were formatted or custom suffix)
    const suffix = val.endsWith(',00') ? ',00' : '';

    return { prefix, target: Math.floor(numericValue), suffix };
  };

  const { prefix, target, suffix } = parseValue(value);

  return (
    <div className={`bg-white rounded-xl border border-slate-200/60 p-5 shadow-card transition-shadow duration-200 hover:shadow-elevated ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">{title}</span>
        {icon && (
          <div className="p-2 bg-brand-50 text-brand rounded-lg">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between">
        <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
          {target > 0 ? (
            <CountUp target={target} prefix={prefix} suffix={suffix} />
          ) : (
            value
          )}
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-1.5 text-[11px] text-slate-400 font-medium">{subtitle}</p>
      )}
    </div>
  );
}

export default StatCard;

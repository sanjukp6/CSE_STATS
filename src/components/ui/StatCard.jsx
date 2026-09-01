import React from 'react';
import { formatValue } from '../../data/departmentData';

/**
 * Reusable StatCard component for KPI numbers with null-safe em dash fallback
 */
export const StatCard = ({
  label,
  value,
  icon: Icon,
  supportingText,
  suffix = '',
  className = ''
}) => {
  const displayValue = formatValue(value, suffix);

  return (
    <div className={`stat-card ${className}`} role="region" aria-label={label}>
      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        {Icon && (
          <div className="stat-card-icon-wrap" aria-hidden="true">
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="stat-card-body">
        <span className="stat-card-value">{displayValue}</span>
      </div>
      {supportingText && (
        <span className="stat-card-supporting">{supportingText}</span>
      )}
    </div>
  );
};

export default StatCard;

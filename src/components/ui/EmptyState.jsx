import React from 'react';
import { Database } from 'lucide-react';

/**
 * Clean and professional empty state component for academic modules
 */
export const EmptyState = ({
  icon: Icon = Database,
  title = "No data available",
  description = "Department data records will be synchronized in future phases.",
  className = ""
}) => {
  return (
    <div className={`empty-state ${className}`} role="status">
      <div className="empty-state-icon-wrap" aria-hidden="true">
        <Icon size={20} />
      </div>
      <p className="empty-state-title">{title}</p>
      {description && <p className="empty-state-desc">{description}</p>}
    </div>
  );
};

export default EmptyState;

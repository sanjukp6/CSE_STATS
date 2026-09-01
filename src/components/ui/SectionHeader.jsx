import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Reusable Section Header for grouping dashboard categories
 */
export const SectionHeader = ({
  title,
  subtitle,
  actionText,
  actionHref = "#",
  onActionClick,
  className = ""
}) => {
  return (
    <div className={`section-header ${className}`}>
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {actionText && (
        <a
          href={actionHref}
          onClick={onActionClick}
          className="section-action-link"
          aria-label={`${actionText} for ${title}`}
        >
          <span>{actionText}</span>
          <ChevronRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

export default SectionHeader;

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Reusable ModuleCard for navigation preview tiles
 */
export const ModuleCard = ({
  title,
  description,
  icon: Icon,
  badge,
  href = "#",
  onClick,
  className = ""
}) => {
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`module-card ${className}`}
      aria-label={`${title}: ${description}`}
    >
      <div className="module-card-top">
        {Icon && (
          <div className="module-card-icon" aria-hidden="true">
            <Icon size={18} />
          </div>
        )}
        <div className="module-card-arrow" aria-hidden="true">
          <ArrowUpRight size={16} />
        </div>
      </div>
      <div className="module-card-content">
        <h3 className="module-card-title">{title}</h3>
        {description && <p className="module-card-desc">{description}</p>}
      </div>
    </a>
  );
};

export default ModuleCard;

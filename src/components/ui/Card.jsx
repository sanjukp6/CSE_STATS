import React from 'react';

/**
 * Reusable Card component for academic dashboard sections
 */
export const Card = ({
  title,
  subtitle,
  icon: Icon,
  actions,
  children,
  footer,
  className = '',
  bodyClassName = ''
}) => {
  return (
    <div className={`card ${className}`}>
      {(title || Icon || actions) && (
        <div className="card-header">
          <div className="card-title-group">
            {Icon && <Icon className="card-header-icon" size={20} aria-hidden="true" />}
            <div>
              {title && <h2 className="card-title">{title}</h2>}
              {subtitle && <p className="card-subtitle">{subtitle}</p>}
            </div>
          </div>
          {actions && <div className="card-header-actions">{actions}</div>}
        </div>
      )}
      <div className={`card-body ${bodyClassName}`}>{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;

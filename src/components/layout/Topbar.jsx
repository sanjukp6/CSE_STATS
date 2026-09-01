import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';

export const Topbar = ({ onMenuToggle, pageTitle = "Department Dashboard" }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onMenuToggle}
          aria-label="Toggle navigation drawer"
        >
          <Menu size={20} />
        </button>
        <div className="topbar-page-title">{pageTitle}</div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="topbar-action-btn"
          aria-label="Search department information"
          title="Search"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          className="topbar-action-btn"
          aria-label="Department notices and alerts"
          title="Notifications"
        >
          <Bell size={18} />
        </button>

        <div className="topbar-divider" role="separator" />

        <div className="user-profile-badge" role="region" aria-label="Current user profile">
          <div className="user-avatar-circle" aria-hidden="true">
            AD
          </div>
          <div className="user-profile-info">
            <span className="user-profile-role">Administrator</span>
            <span className="user-profile-sub">CSE Department</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;

import React from 'react';
import bietLogo from '../../assets/biet_logo.png';
import {
  LayoutDashboard,
  Building2,
  Users,
  GraduationCap,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Trophy,
  Settings
} from 'lucide-react';

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'overview', label: 'Department Overview', icon: Building2 },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'faculty', label: 'Faculty', icon: GraduationCap },
  { id: 'academics', label: 'Academics', icon: BookOpen },
  { id: 'placements', label: 'Placements & Training', icon: Briefcase },
  { id: 'activities', label: 'Activities', icon: CalendarCheck },
  { id: 'achievements', label: 'Achievements', icon: Trophy }
];

export const Sidebar = ({ isOpen, onClose, activeItem = 'dashboard', onItemClick }) => {
  const handleItemClick = (e, id) => {
    e.preventDefault();
    if (onItemClick) {
      onItemClick(id);
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <aside
      className={`sidebar ${isOpen ? 'mobile-open' : ''}`}
      aria-label="Department Navigation Sidebar"
    >
      <div className="sidebar-header">
        <img
          src={bietLogo}
          alt="BIET Logo"
          className="sidebar-logo-img"
        />
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-title">BIET</span>
          <span className="sidebar-brand-subtitle">CSE Department</span>
        </div>
      </div>

      <nav className="sidebar-nav-container" aria-label="Main Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeItem;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleItemClick(e, item.id)}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={18} className="nav-icon" aria-hidden="true" />
              <span className="nav-text">{item.label}</span>
            </a>
          );
        })}

        <div className="sidebar-separator" role="separator" />

        <a
          href="#settings"
          onClick={(e) => handleItemClick(e, 'settings')}
          className={`sidebar-nav-item ${activeItem === 'settings' ? 'active' : ''}`}
          aria-current={activeItem === 'settings' ? 'page' : undefined}
        >
          <Settings size={18} className="nav-icon" aria-hidden="true" />
          <span className="nav-text">Settings</span>
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;

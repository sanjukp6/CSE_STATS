import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export const DashboardLayout = ({ children, activeNav = 'dashboard', onNavChange }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setMobileSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div className="app-container">
      {/* Mobile Backdrop Overlay */}
      <div
        className={`sidebar-overlay ${mobileSidebarOpen ? 'mobile-open' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={mobileSidebarOpen}
        onClose={closeSidebar}
        activeItem={activeNav}
        onItemClick={onNavChange}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">
        <Topbar onMenuToggle={toggleSidebar} pageTitle="Department Dashboard" />
        <main className="content-area" id="main-content" tabIndex="-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

import React, { useState } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import DepartmentHeader from './components/dashboard/DepartmentHeader';
import DepartmentOverview from './components/dashboard/DepartmentOverview';
import StatisticsGrid from './components/dashboard/StatisticsGrid';
import StudentStatistics from './components/dashboard/StudentStatistics';
import FacultyOverview from './components/dashboard/FacultyOverview';
import PlacementOverview from './components/dashboard/PlacementOverview';
import AcademicOverview from './components/dashboard/AcademicOverview';
import ActivitiesOverview from './components/dashboard/ActivitiesOverview';
import QuickAccess from './components/dashboard/QuickAccess';

export function App() {
  const [activeNav, setActiveNav] = useState('dashboard');

  const handleNavChange = (navId) => {
    setActiveNav(navId);
  };

  return (
    <DashboardLayout activeNav={activeNav} onNavChange={handleNavChange}>
      <div className="dashboard-stack">
        {/* Department Page Header & Institution Context */}
        <DepartmentHeader />

        {/* 4 Primary KPI Statistics */}
        <StatisticsGrid />

        {/* Department Overview Details */}
        <DepartmentOverview />

        {/* 2-Column Split: Student Statistics & Faculty Overview */}
        <div className="dashboard-split-grid">
          <StudentStatistics />
          <FacultyOverview />
        </div>

        {/* Placement & Training Preview */}
        <PlacementOverview />

        {/* Academic Information Preview Modules */}
        <AcademicOverview />

        {/* Department Activities & Achievements Preview */}
        <ActivitiesOverview />

        {/* Quick Access Module Directory */}
        <QuickAccess />

        {/* Academic System Footer */}
        <footer className="dashboard-footer">
          <p>
            Bapuji Institute of Engineering and Technology, Davanagere — Department of Computer Science & Engineering
          </p>
          <p style={{ marginTop: '4px', fontSize: '11px' }}>
            Internal Department Information Management System • Phase 1
          </p>
        </footer>
      </div>
    </DashboardLayout>
  );
}

export default App;

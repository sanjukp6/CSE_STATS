import React from 'react';
import { departmentData, formatValue } from '../../data/departmentData';
import { Calendar, UserCheck } from 'lucide-react';
import bietLogo from '../../assets/biet_logo.png';

export const DepartmentHeader = () => {
  const { department, institution } = departmentData;

  return (
    <div className="department-header-card">
      <div className="dept-header-main">
        <div className="dept-logo-container" aria-hidden="true">
          <img
            src={bietLogo}
            alt="BIET Institutional Seal"
            className="dept-header-logo-img"
          />
        </div>
        <div className="dept-title-group">
          <h1>Department Dashboard</h1>
          <div className="dept-subtitle">{department.name}</div>
          <div className="dept-institution">
            {institution.name}, {institution.location}
          </div>
        </div>
      </div>

      <div className="dept-meta-pills">
        <div className="meta-pill" title="Current Department Academic Year">
          <Calendar size={14} className="card-header-icon" aria-hidden="true" />
          <span className="meta-pill-label">Academic Year</span>
          <span className="meta-pill-value">{formatValue(department.academicYear)}</span>
        </div>

        <div className="meta-pill" title="Head of Department">
          <UserCheck size={14} className="card-header-icon" aria-hidden="true" />
          <span className="meta-pill-label">HOD</span>
          <span className="meta-pill-value">{formatValue(department.hod)}</span>
        </div>
      </div>
    </div>
  );
};

export default DepartmentHeader;

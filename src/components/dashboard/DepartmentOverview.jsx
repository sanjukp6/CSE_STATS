import React from 'react';
import Card from '../ui/Card';
import { departmentData, formatValue } from '../../data/departmentData';
import { Building2 } from 'lucide-react';

export const DepartmentOverview = () => {
  const { department, institution } = departmentData;

  return (
    <Card
      title="Department Overview"
      subtitle="Institutional and administrative departmental records"
      icon={Building2}
    >
      <div className="dept-details-grid">
        <div className="dept-detail-item">
          <span className="dept-detail-label">Department</span>
          <span className="dept-detail-value">{department.name}</span>
        </div>

        <div className="dept-detail-item">
          <span className="dept-detail-label">Institution</span>
          <span className="dept-detail-value">{institution.name}</span>
        </div>

        <div className="dept-detail-item">
          <span className="dept-detail-label">Location</span>
          <span className="dept-detail-value">{institution.location}</span>
        </div>

        <div className="dept-detail-item">
          <span className="dept-detail-label">Academic Year</span>
          <span className="dept-detail-value">{formatValue(department.academicYear)}</span>
        </div>

        <div className="dept-detail-item">
          <span className="dept-detail-label">HOD</span>
          <span className="dept-detail-value">{formatValue(department.hod)}</span>
        </div>
      </div>
    </Card>
  );
};

export default DepartmentOverview;

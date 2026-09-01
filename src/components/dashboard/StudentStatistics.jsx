import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { departmentData, formatValue } from '../../data/departmentData';
import { Users, BarChart3 } from 'lucide-react';

export const StudentStatistics = () => {
  const { students } = departmentData;

  const years = [
    { label: '1st Year', value: students.firstYear },
    { label: '2nd Year', value: students.secondYear },
    { label: '3rd Year', value: students.thirdYear },
    { label: '4th Year', value: students.fourthYear }
  ];

  return (
    <Card
      title="Student Statistics"
      subtitle="Year-wise distribution and academic performance indicators"
      icon={Users}
    >
      <div className="student-stats-wrapper">
        <div className="year-strength-container">
          <div className="year-strength-header">
            <span className="year-strength-title">Year-wise Student Strength</span>
          </div>

          {/* Intentional Empty State Analytics container per specification */}
          <EmptyState
            icon={BarChart3}
            title="Student data will be available here"
            description="Student enrollment records and year-wise strength will appear once synchronized."
          />

          <div className="year-pills-row">
            {years.map((yr) => (
              <div key={yr.label} className="year-pill">
                <div className="year-pill-name">{yr.label}</div>
                <div className="year-pill-val">{formatValue(yr.value)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="metrics-row">
          <div className="metric-box">
            <span className="metric-box-label">Attendance</span>
            <span className="metric-box-value">{formatValue(students.attendance, '%')}</span>
          </div>

          <div className="metric-box">
            <span className="metric-box-label">Pass Percentage</span>
            <span className="metric-box-value">{formatValue(students.passPercentage, '%')}</span>
          </div>

          <div className="metric-box">
            <span className="metric-box-label">Placement Percentage</span>
            <span className="metric-box-value">{formatValue(students.placementPercentage, '%')}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StudentStatistics;

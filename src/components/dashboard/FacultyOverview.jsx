import React from 'react';
import Card from '../ui/Card';
import { departmentData, formatValue } from '../../data/departmentData';
import { GraduationCap, ArrowRight } from 'lucide-react';

export const FacultyOverview = () => {
  const { facultyOverview } = departmentData;

  const categories = [
    { label: 'Professors', value: facultyOverview.professors },
    { label: 'Associate Professors', value: facultyOverview.associateProfessors },
    { label: 'Assistant Professors', value: facultyOverview.assistantProfessors }
  ];

  const headerAction = (
    <a
      href="#faculty"
      className="section-action-link"
      aria-label="Navigate to Faculty module"
    >
      <span>View Faculty</span>
      <ArrowRight size={14} aria-hidden="true" />
    </a>
  );

  return (
    <Card
      title="Faculty Overview"
      subtitle="Cadre distribution and faculty cadre strengths"
      icon={GraduationCap}
      actions={headerAction}
    >
      <div className="faculty-breakdown-list">
        <div className="faculty-total-box">
          <span className="faculty-total-label">Total Faculty</span>
          <span className="faculty-total-val">{formatValue(facultyOverview.total)}</span>
        </div>

        <div className="faculty-category-grid">
          {categories.map((cat) => (
            <div key={cat.label} className="faculty-cat-item">
              <span className="faculty-cat-name">{cat.label}</span>
              <span className="faculty-cat-val">{formatValue(cat.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default FacultyOverview;

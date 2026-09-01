import React from 'react';
import Card from '../ui/Card';
import { departmentData, formatValue } from '../../data/departmentData';
import { Briefcase } from 'lucide-react';

export const PlacementOverview = () => {
  const { placements } = departmentData;

  const placementMetrics = [
    { label: 'Students Placed', value: placements.studentsPlaced },
    { label: 'Companies Visited', value: placements.companiesVisited },
    { label: 'Internships', value: placements.internships },
    { label: 'Highest Package', value: placements.highestPackage ? `₹ ${placements.highestPackage} LPA` : null },
    { label: 'Average Package', value: placements.averagePackage ? `₹ ${placements.averagePackage} LPA` : null }
  ];

  return (
    <Card
      title="Placement & Training"
      subtitle="Recruitment drive statistics and student internship summary"
      icon={Briefcase}
    >
      <div className="placement-metrics-grid">
        {placementMetrics.map((item, idx) => (
          <div
            key={item.label}
            className={`placement-metric-card ${idx >= 3 ? 'wide' : ''}`}
          >
            <span className="placement-metric-label">{item.label}</span>
            <span className="placement-metric-val">{formatValue(item.value)}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default PlacementOverview;

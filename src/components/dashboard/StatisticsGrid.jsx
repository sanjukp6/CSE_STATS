import React from 'react';
import StatCard from '../ui/StatCard';
import { departmentData } from '../../data/departmentData';
import { Users, GraduationCap, Briefcase, BookOpen } from 'lucide-react';

export const StatisticsGrid = () => {
  const { statistics } = departmentData;

  const kpis = [
    {
      id: 'students',
      label: 'Students',
      value: statistics.students,
      icon: Users,
      supportingText: 'Enrolled across all years'
    },
    {
      id: 'faculty',
      label: 'Faculty',
      value: statistics.faculty,
      icon: GraduationCap,
      supportingText: 'Teaching and research faculty'
    },
    {
      id: 'placement',
      label: 'Placement',
      value: statistics.placement,
      icon: Briefcase,
      supportingText: 'Current batch placement record'
    },
    {
      id: 'programs',
      label: 'Academic Programs',
      value: statistics.programs,
      icon: BookOpen,
      supportingText: 'Approved UG & PG programs'
    }
  ];

  return (
    <section aria-label="Key Department Statistics">
      <div className="kpi-grid">
        {kpis.map((kpi) => (
          <StatCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            icon={kpi.icon}
            supportingText={kpi.supportingText}
          />
        ))}
      </div>
    </section>
  );
};

export default StatisticsGrid;

import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import {
  Users,
  GraduationCap,
  BookOpen,
  Briefcase,
  CalendarCheck,
  ArrowRight
} from 'lucide-react';

const quickAccessItems = [
  {
    id: 'qa-students',
    title: 'Student Statistics',
    description: 'Strength, attendance & records',
    icon: Users,
    href: '#students'
  },
  {
    id: 'qa-faculty',
    title: 'Faculty Information',
    description: 'Faculty directory & designations',
    icon: GraduationCap,
    href: '#faculty'
  },
  {
    id: 'qa-academics',
    title: 'Academic Information',
    description: 'Curricula, timetables & calendars',
    icon: BookOpen,
    href: '#academics'
  },
  {
    id: 'qa-placements',
    title: 'Placement & Training',
    description: 'Campus recruitment & internships',
    icon: Briefcase,
    href: '#placements'
  },
  {
    id: 'qa-activities',
    title: 'Department Activities',
    description: 'Workshops, events & achievements',
    icon: CalendarCheck,
    href: '#activities'
  }
];

export const QuickAccess = () => {
  return (
    <section aria-label="Quick Access Module Directory">
      <SectionHeader
        title="Quick Access"
        subtitle="Direct navigation shortcuts to key departmental management modules"
      />
      <div className="quick-access-grid">
        {quickAccessItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.href}
              className="quick-access-card"
              aria-label={`Open ${item.title}: ${item.description}`}
            >
              <div className="quick-access-icon" aria-hidden="true">
                <Icon size={20} />
              </div>
              <div className="quick-access-info">
                <div className="quick-access-title">{item.title}</div>
                <div className="quick-access-desc">{item.description}</div>
              </div>
              <div className="quick-access-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default QuickAccess;

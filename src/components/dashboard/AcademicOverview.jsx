import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import ModuleCard from '../ui/ModuleCard';
import { BookOpen, Calendar, Clock, FileText, Award } from 'lucide-react';

const academicIcons = {
  'courses-offered': BookOpen,
  'timetable': Clock,
  'academic-calendar': Calendar,
  'internal-results': FileText,
  'university-results': Award
};

export const AcademicOverview = () => {
  const modules = [
    {
      id: 'courses-offered',
      title: 'Courses Offered',
      description: 'Undergraduate (B.E.) and Postgraduate scheme and syllabi',
      href: '#academics-courses'
    },
    {
      id: 'timetable',
      title: 'Timetable',
      description: 'Semester class, laboratory batch, and faculty schedules',
      href: '#academics-timetable'
    },
    {
      id: 'academic-calendar',
      title: 'Academic Calendar',
      description: 'VTU academic milestones, event dates & exam schedules',
      href: '#academics-calendar'
    },
    {
      id: 'internal-results',
      title: 'Internal Examination Results',
      description: 'Continuous Internal Evaluation (CIE) and IA-1/2/3 scores',
      href: '#academics-cie'
    },
    {
      id: 'university-results',
      title: 'University Results',
      description: 'Semester End Examination (SEE) pass percentage and ranks',
      href: '#academics-see'
    }
  ];

  return (
    <section aria-label="Academic Information Modules">
      <SectionHeader
        title="Academic Information"
        subtitle="Department curriculum, scheduling, calendars, and examination records"
      />
      <div className="modules-grid-5">
        {modules.map((item) => {
          const IconComponent = academicIcons[item.id] || BookOpen;
          return (
            <ModuleCard
              key={item.id}
              title={item.title}
              description={item.description}
              icon={IconComponent}
              href={item.href}
            />
          );
        })}
      </div>
    </section>
  );
};

export default AcademicOverview;

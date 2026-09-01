import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import ModuleCard from '../ui/ModuleCard';
import {
  Laptop,
  Users,
  Mic,
  Code,
  FolderGit2,
  Trophy
} from 'lucide-react';

const activityIcons = {
  'workshops': Laptop,
  'seminars': Users,
  'guest-lectures': Mic,
  'technical-events': Code,
  'student-projects': FolderGit2,
  'achievements': Trophy
};

export const ActivitiesOverview = () => {
  const activityCategories = [
    {
      id: 'workshops',
      title: 'Workshops',
      description: 'No activity data available',
      href: '#activities-workshops'
    },
    {
      id: 'seminars',
      title: 'Seminars',
      description: 'No activity data available',
      href: '#activities-seminars'
    },
    {
      id: 'guest-lectures',
      title: 'Guest Lectures',
      description: 'No activity data available',
      href: '#activities-guest-lectures'
    },
    {
      id: 'technical-events',
      title: 'Technical Events',
      description: 'No activity data available',
      href: '#activities-technical-events'
    },
    {
      id: 'student-projects',
      title: 'Student Projects',
      description: 'No activity data available',
      href: '#activities-projects'
    },
    {
      id: 'achievements',
      title: 'Achievements',
      description: 'No activity data available',
      href: '#activities-achievements'
    }
  ];

  return (
    <section aria-label="Department Activities & Achievements">
      <SectionHeader
        title="Department Activities"
        subtitle="Workshops, technical events, seminars, projects, and achievements records"
      />
      <div className="modules-grid-6">
        {activityCategories.map((cat) => {
          const IconComponent = activityIcons[cat.id] || Laptop;
          return (
            <ModuleCard
              key={cat.id}
              title={cat.title}
              description={cat.description}
              icon={IconComponent}
              href={cat.href}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ActivitiesOverview;

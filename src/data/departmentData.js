/**
 * Bapuji Institute of Engineering and Technology (BIET), Davanagere
 * Department of Computer Science and Engineering (CSE)
 * 
 * Central Department Information Data Store
 * Note: Unavailable data remains strictly null per Phase 1 specification.
 */

export const departmentData = {
  institution: {
    name: "Bapuji Institute of Engineering and Technology",
    shortName: "BIET",
    location: "Davanagere",
    state: "Karnataka",
    affiliation: "Visvesvaraya Technological University (VTU), Belagavi",
    type: "Autonomous / Affiliated Engineering Institution"
  },

  department: {
    name: "Department of Computer Science and Engineering",
    shortName: "CSE",
    code: "CS",
    hod: null, // Displays as "—"
    academicYear: null // Displays as "—"
  },

  // Primary KPI Statistics
  statistics: {
    students: null, // Displays as "—"
    faculty: null,  // Displays as "—"
    placement: null,// Displays as "—"
    programs: null  // Displays as "—"
  },

  // Student Module Preview
  students: {
    firstYear: null,
    secondYear: null,
    thirdYear: null,
    fourthYear: null,
    attendance: null,
    passPercentage: null,
    placementPercentage: null
  },

  // Faculty Module Preview
  facultyOverview: {
    total: null,
    professors: null,
    associateProfessors: null,
    assistantProfessors: null
  },

  // Placement & Training Preview
  placements: {
    studentsPlaced: null,
    companiesVisited: null,
    highestPackage: null,
    averagePackage: null,
    internships: null
  },

  // Academic Information Preview Modules
  academics: {
    modules: [
      {
        id: "courses-offered",
        title: "Courses Offered",
        description: "Undergraduate (B.E.) & Postgraduate curricula details and schemes"
      },
      {
        id: "timetable",
        title: "Timetable",
        description: "Classroom schedules, laboratory batches, and master faculty timetable"
      },
      {
        id: "academic-calendar",
        title: "Academic Calendar",
        description: "VTU & college semester calendar, events, and examination schedules"
      },
      {
        id: "internal-results",
        title: "Internal Examination Results",
        description: "Continuous Internal Evaluation (CIE) and IA-1/IA-2/IA-3 records"
      },
      {
        id: "university-results",
        title: "University Results",
        description: "Semester End Examinations (SEE) results, SGPA/CGPA departmental metrics"
      }
    ]
  },

  // Department Activities Preview Categories
  activities: {
    categories: [
      {
        id: "workshops",
        title: "Workshops",
        description: "Technical workshops, skill enhancement, and hands-on bootcamps",
        count: null
      },
      {
        id: "seminars",
        title: "Seminars",
        description: "Technical seminars and research colloquiums conducted by the department",
        count: null
      },
      {
        id: "guest-lectures",
        title: "Guest Lectures",
        description: "Expert talk series and invited lectures from academia and industry",
        count: null
      },
      {
        id: "technical-events",
        title: "Technical Events",
        description: "Hackathons, coding challenges, symposiums, and forum fests",
        count: null
      },
      {
        id: "student-projects",
        title: "Student Projects",
        description: "Final year capstone projects, mini-projects, and funded student research",
        count: null
      },
      {
        id: "achievements",
        title: "Achievements",
        description: "Faculty publications, patent filings, grants, and student accolades",
        count: null
      }
    ]
  },

  // Quick Access Navigation
  quickAccess: [
    {
      id: "qa-students",
      title: "Student Statistics",
      description: "Strength, attendance & records",
      target: "students"
    },
    {
      id: "qa-faculty",
      title: "Faculty Information",
      description: "Faculty directory & designations",
      target: "faculty"
    },
    {
      id: "qa-academics",
      title: "Academic Information",
      description: "Curricula, timetables & calendars",
      target: "academics"
    },
    {
      id: "qa-placements",
      title: "Placement & Training",
      description: "Campus recruitment & internships",
      target: "placements"
    },
    {
      id: "qa-activities",
      title: "Department Activities",
      description: "Workshops, events & achievements",
      target: "activities"
    }
  ]
};

/**
 * Gracefully formats any null or undefined data point to the academic em dash (—)
 */
export const formatValue = (value, suffix = '') => {
  if (value === null || value === undefined || value === '') {
    return '—';
  }
  return `${value}${suffix}`;
};

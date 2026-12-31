import type { ProfileData } from '../types/profile';

/**
 * Fallback profile data matching supabase/schema.sql and verified HR career details.
 * Used when Supabase environment variables are not yet configured locally,
 * or to gracefully supply defaults for newly introduced optional JSONB keys
 * without altering the existing Supabase schema or records.
 */
export const SEED_PROFILE: ProfileData = {
  fullName: 'Mahak Tripathi',
  brandLabel: 'MAHAK TRIPATHI',
  initials: 'MT',
  designation: 'HR Generalist | HR Operations | Talent Acquisition',
  professionalHeadline: 'HR Generalist | HR Operations & Talent Acquisition',
  currentCompany: 'Javi Systems India Pvt. Ltd.',
  currentLocation: 'India',
  email: 'tripathimahak5@gmail.com',
  phoneDisplay: '+91 83030 20725',
  phoneHref: '+918303020725',
  showPhonePublicly: true,
  linkedinUrl: 'https://linkedin.com/in/mahak-tripathi-aqmba-648220313',
  socialLinks: [],
  profilePhotoUrl: '',
  profilePhotoPath: '',
  profilePhotoPosition: { x: 50, y: 25 },
  professionalSummary:
    'MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. Experienced in employee onboarding, HR documentation, payroll coordination, statutory processes and recruitment operations.',
  aboutSubheading: 'People-focused. Process-driven. Growth-oriented.',
  aboutDescription:
    'I am Mahak Tripathi, an MBA-qualified Human Resources professional with practical experience across HR Generalist Operations, Talent Acquisition and employee lifecycle management.\n\nMy professional experience has allowed me to work across multiple HR functions, including employee onboarding, recruitment, payroll coordination, HR documentation, employee relations, statutory compliance support and HR administration.\n\nI have developed practical exposure to HR systems such as Keka, Zoho, greytHR and Oracle HRMS, along with recruitment platforms and employee management processes.\n\nI enjoy working at the intersection of people and processes, contributing to organized HR operations, positive employee experiences and efficient workplace administration.',
  careerObjective:
    'My professional objective is to continue developing as a versatile HR professional while contributing meaningfully to organizational growth and employee well-being.',
  professionalIntroduction:
    'MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. Experienced in employee onboarding, HR documentation, payroll coordination, statutory processes and recruitment operations.',
  expertiseTags: [
    'HR Operations',
    'Talent Acquisition',
    'Employee Lifecycle Management',
    'Onboarding & Offboarding',
    'Payroll Coordination',
    'HR Administration',
    'Statutory Coordination',
    'Employee Relations',
  ],
  careerInterests: [
    'HR Operations',
    'Talent Acquisition',
    'Employee Lifecycle Management',
    'Employee Experience',
  ],
  employmentStatus: 'Currently Employed — HR Generalist',
  availableForOpportunities: false,
  availabilityText: 'Open to Exploring HR Opportunities',
  hero: {
    tagline: 'HR GENERALIST  |  HR OPERATIONS  |  TALENT ACQUISITION',
    headline: 'Building Better Workplaces Through People, Processes & Purpose.',
    introParagraph:
      'MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. Experienced in employee onboarding, HR documentation, payroll coordination, statutory processes and recruitment operations.',
    primaryButtonText: 'Explore My Experience',
    secondaryButtonText: "Let's Connect",
    resumeButtonText: 'Download Resume',
    showHeroPhoto: true,
    heroPhotoUrl: '',
    heroPhotoPath: '',
    heroPhotoPosition: { x: 50, y: 25 },
  },
  footerRole: 'Mahak Tripathi | Human Resources Professional',
  footerTagline: 'People. Processes. Possibilities.',
  experiences: [
    {
      id: 'javi-systems',
      title: 'HR Generalist',
      company: 'Javi Systems India Pvt. Ltd.',
      duration: 'May 2026 – Present',
      current: true,
      description:
        'Managing day-to-day HR operations and employee lifecycle activities, supporting organizational administration, employee engagement and statutory coordination.',
      responsibilities: [
        'Employee onboarding and joining formalities.',
        'HR documentation and employee records.',
        'Payroll coordination.',
        'Attendance and leave management.',
        'ESIC and PF documentation.',
        'UAN creation and employee support.',
        'HRMS administration.',
        'Employee engagement and HR coordination.',
      ],
      toolsLabel: 'Systems & Tools',
      tools: ['Keka', 'Zoho', 'Microsoft Excel'],
    },
    {
      id: 'railyatri',
      title: 'HR Operations Intern',
      company: 'RailYatri',
      duration: 'February 2026 – May 2026',
      description:
        'Supported HR operations, employee lifecycle processes, payroll validation and HRMIS administration.',
      responsibilities: [
        'Employee onboarding and offboarding.',
        'Employee documentation.',
        'Payroll validation.',
        'HRMIS and greytHR database management.',
        'Exit documentation.',
        'Insurance and ESIC coordination.',
      ],
      toolsLabel: 'Systems & Tools',
      tools: ['greytHR', 'HRMIS', 'Microsoft Excel'],
    },
    {
      id: 'quess-recruiter',
      title: 'HR Recruiter',
      company: 'Quess Corp Limited',
      duration: 'July 2025 – February 2026',
      description:
        'Managed end-to-end recruitment coordination across multiple positions and hiring requirements.',
      responsibilities: [
        'Candidate sourcing and screening.',
        'Recruitment coordination.',
        'Interview scheduling.',
        'Salary negotiations.',
        'Offer letter processing.',
        'Candidate onboarding coordination.',
      ],
      toolsLabel: 'Platforms',
      tools: ['Naukri', 'LinkedIn', 'Apna', 'WorkIndia', 'Monster'],
    },
    {
      id: 'quess-trainee',
      title: 'HR Recruitment Trainee',
      company: 'Quess Corp Limited',
      location: 'New Delhi',
      duration: 'September 2024 – October 2024',
      description:
        'Supported recruitment operations, interview coordination and HR administrative activities.',
      responsibilities: [
        'Candidate sourcing.',
        'Screening assistance.',
        'Interview scheduling.',
        'Recruitment documentation.',
        'HR administrative support.',
      ],
    },
  ],
  expertiseCategories: [
    {
      id: 'hr-generalist-admin',
      title: 'HR Generalist & Administration',
      description:
        'Structured day-to-day HR administration, accurate documentation and reliable workplace coordination.',
      iconKey: 'operations',
      items: [
        'HR Administration',
        'HR Documentation & Letters',
        'Employee Records Management',
        'Attendance & Leave Management',
        'HR Reporting & Trackers',
        'HRMS Administration',
      ],
    },
    {
      id: 'employee-lifecycle',
      title: 'Employee Lifecycle Management',
      description:
        'Supporting employees smoothly from offer acceptance and onboarding through exit formalities.',
      iconKey: 'lifecycle',
      items: [
        'Employee Onboarding',
        'Induction & Orientation',
        'Document Verification',
        'Employee Database Management',
        'Employee Offboarding',
        'Exit Documentation',
      ],
    },
    {
      id: 'talent-acquisition',
      title: 'Talent Acquisition',
      description:
        'Coordinated hiring workflows from candidate sourcing and screening to offer processing.',
      iconKey: 'talent',
      items: [
        'Candidate Sourcing',
        'Screening & Shortlisting',
        'Interview Scheduling',
        'Recruitment Coordination',
        'Salary Negotiations',
        'Offer Letter Processing',
      ],
    },
    {
      id: 'payroll-statutory',
      title: 'Payroll & Statutory Coordination',
      description:
        'Supporting accurate payroll inputs, statutory enrollment documentation and employee insurance processes.',
      iconKey: 'payroll',
      items: [
        'Payroll Coordination',
        'Payroll Validation',
        'ESIC Documentation',
        'PF Documentation',
        'UAN Creation',
        'Insurance Coordination',
      ],
    },
    {
      id: 'employee-relations',
      title: 'Employee Relations & Engagement',
      description:
        'Building approachable HR support through timely communication, query resolution and engagement activities.',
      iconKey: 'experience',
      items: [
        'Employee Support',
        'Query & Grievance Handling',
        'Employee Engagement',
        'Workplace Coordination',
        'Vendor Coordination',
        'Cross-Functional Collaboration',
      ],
    },
  ],
  skillCategories: [
    {
      id: 'hrms-hris',
      title: 'HRMS & HRIS',
      description: 'Core employee management and HR information systems.',
      skills: ['Keka', 'Zoho', 'greytHR', 'Oracle HRMS', 'TALLITE'],
    },
    {
      id: 'recruitment-platforms',
      title: 'Recruitment Platforms',
      description: 'Job boards and applicant tracking systems for sourcing.',
      skills: ['Naukri', 'LinkedIn', 'Apna', 'WorkIndia', 'Monster', 'ATS Platforms'],
    },
    {
      id: 'hr-operations',
      title: 'HR Operations',
      description: 'Day-to-day operational and lifecycle processes.',
      skills: [
        'Employee Onboarding',
        'Employee Offboarding',
        'Payroll Coordination',
        'Attendance Management',
        'Leave Management',
        'HR Documentation',
      ],
    },
    {
      id: 'compliance',
      title: 'Compliance',
      description: 'Statutory documentation and employee benefits coordination.',
      skills: ['ESIC', 'PF', 'UAN', 'Insurance Coordination'],
    },
    {
      id: 'productivity',
      title: 'Productivity',
      description: 'Reporting, data maintenance and operational tracking.',
      skills: [
        'Microsoft Excel',
        'HR Reporting',
        'Employee Database Management',
        'HR Trackers',
      ],
    },
  ],
  contributions: [
    {
      id: 'contrib-lifecycle',
      title: 'Employee Lifecycle Management',
      description:
        'Supporting employee onboarding, offboarding, documentation and employee lifecycle processes.',
      iconKey: 'lifecycle',
    },
    {
      id: 'contrib-operations',
      title: 'HR Operations',
      description:
        'Coordinating attendance, payroll validation, employee records and day-to-day HR administration.',
      iconKey: 'operations',
    },
    {
      id: 'contrib-statutory',
      title: 'Statutory Coordination',
      description:
        'Supporting ESIC, PF, UAN and employee insurance-related processes.',
      iconKey: 'compliance',
    },
    {
      id: 'contrib-talent',
      title: 'Talent Acquisition',
      description:
        'Supporting candidate sourcing, screening, interview coordination and offer management.',
      iconKey: 'talent',
    },
  ],
  education: [
    {
      id: 'mba',
      degree: 'MBA',
      specialization: 'Human Resources & Marketing',
      institution: 'United Institute of Management, Prayagraj',
      year: '2025',
      result: '71%',
    },
    {
      id: 'bsc',
      degree: 'Bachelor of Science (B.Sc.)',
      institution: 'University of Allahabad',
      year: '2022',
      result: '90.4%',
    },
  ],
  resume: {
    url: '',
    path: '',
    displayName: 'Mahak Tripathi — HR Resume',
    fileName: '',
    updatedAt: '',
  },
  seo: {
    pageTitle: 'Mahak Tripathi | HR Generalist | HR Operations & Talent Acquisition',
    metaDescription:
      "Explore Mahak Tripathi's professional HR portfolio, showcasing experience in HR Operations, Talent Acquisition, Employee Lifecycle Management, HRMS and Payroll Coordination.",
    ogTitle: 'Mahak Tripathi | HR Generalist | HR Operations & Talent Acquisition',
    ogDescription:
      'MBA-qualified HR professional experienced in HR Operations, Talent Acquisition, Employee Lifecycle Management, HRMS and Payroll Coordination.',
  },
};

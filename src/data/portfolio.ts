export interface NavItem {
  id: string;
  label: string;
}

export interface HighlightItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location?: string;
  duration: string;
  current?: boolean;
  description: string;
  responsibilities: string[];
  toolsLabel?: string;
  tools?: string[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  items: string[];
  iconKey: 'operations' | 'talent' | 'payroll' | 'experience' | 'technology' | 'admin';
}

export interface ToolItem {
  name: string;
  category: 'HRMS & Systems' | 'Recruitment Platforms' | 'Productivity';
  monogram: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  year: string;
  result: string;
}

export const SITE_INFO = {
  name: 'Mahak Tripathi',
  brand: 'MAHAK TRIPATHI',
  roleLabel: 'HR PROFESSIONAL  |  MBA',
  headline: 'Building Better Workplaces Through People, Processes & Purpose.',
  heroDescription:
    "Hello, I'm Mahak Tripathi — an MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. I believe effective human resource management is built on strong people relationships, structured processes and continuous organizational development.",
  // Keep false until Mahak explicitly confirms active job search
  showOpenToOpportunities: false,
  email: 'tripathimahak5@gmail.com',
  phoneDisplay: '+91 83030 20725',
  phoneHref: '+918303020725',
  linkedinUrl: 'https://linkedin.com/in/mahak-tripathi-aqmba-648220313',
  footerTagline: 'People. Processes. Possibilities.',
  footerRole: 'Mahak Tripathi | Human Resources Professional',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am Mahak Tripathi, an MBA-qualified Human Resources professional with practical experience across HR Generalist Operations, Talent Acquisition and employee lifecycle management.',
  'My professional experience has allowed me to work across multiple HR functions, including employee onboarding, recruitment, payroll coordination, HR documentation, employee relations, statutory compliance support and HR administration.',
  'I have developed practical exposure to HR systems such as Keka, Zoho, greytHR and Oracle HRMS, along with recruitment platforms and employee management processes.',
  'I enjoy working at the intersection of people and processes, contributing to organized HR operations, positive employee experiences and efficient workplace administration.',
  'My professional objective is to continue developing as a versatile HR professional while contributing meaningfully to organizational growth and employee well-being.',
];

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    number: '01',
    title: 'HR Operations',
    description:
      'Structured day-to-day administration spanning onboarding, documentation, payroll coordination, statutory compliance support, and HR trackers.',
    tags: ['Onboarding', 'Compliance Support', 'HRMIS'],
  },
  {
    number: '02',
    title: 'Talent Acquisition',
    description:
      'End-to-end hiring coordination across sourcing, screening, shortlisting, interview scheduling, salary negotiations, and offer management.',
    tags: ['Sourcing', 'Interviews', 'Offers'],
  },
  {
    number: '03',
    title: 'Employee Experience',
    description:
      'Fostering supportive workplaces through employee orientation, grievance handling, engagement activities, and clear communication.',
    tags: ['Engagement', 'Orientation', 'Relations'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'javi-systems',
    title: 'HR Generalist',
    company: 'Javi Systems India Pvt. Ltd.',
    duration: 'May 2026 – Present',
    current: true,
    description:
      'Managing day-to-day HR operations and employee lifecycle activities, supporting organizational administration, employee engagement and HR processes.',
    responsibilities: [
      'Managing employee onboarding, offer letters, joining formalities and documentation.',
      'Conducting employee induction and orientation on company policies, Keka and Zoho.',
      'Preparing HR documents, including LOIs, warning letters, termination letters, contract letters and internship letters.',
      'Coordinating payroll processing, attendance and leave administration.',
      'Handling ESIC registration, ESIC e-Cards, PF enrollment and UAN creation.',
      'Supporting employee health insurance documentation and claims coordination.',
      'Maintaining joining, ESIC and PF trackers and preparing weekly HR reports.',
      'Managing employee email accounts, access permissions, biometric enrollment and employee ID cards.',
      'Addressing employee queries and grievances.',
      'Coordinating vendors, employee engagement activities and organizational celebrations.',
    ],
    toolsLabel: 'Technology',
    tools: ['Keka', 'Zoho', 'Microsoft Excel'],
  },
  {
    id: 'railyatri',
    title: 'HR Operations Intern',
    company: 'RailYatri',
    duration: 'February 2026 – May 2026',
    description: 'Supported HR operations, employee lifecycle processes and HR administration.',
    responsibilities: [
      'Assisted with employee onboarding and joining formalities.',
      'Supported document verification and employee offboarding.',
      'Assisted with payroll validation and employee record maintenance.',
      'Maintained HRMIS and greytHR employee databases.',
      'Coordinated relieving letters and exit documentation.',
      'Supported ESIC card processing and medical insurance enrollment.',
    ],
    toolsLabel: 'Technology',
    tools: ['greytHR', 'HRMIS', 'Microsoft Excel'],
  },
  {
    id: 'quess-recruiter',
    title: 'Human Resource Recruiter',
    company: 'Quess Corp Limited',
    duration: 'July 2025 – February 2026',
    description: 'Managed recruitment activities across multiple positions and client requirements.',
    responsibilities: [
      'Candidate sourcing and screening.',
      'Shortlisting and interview coordination.',
      'Salary negotiations and offer processing.',
      'Candidate documentation and onboarding coordination.',
      'Recruitment database management.',
    ],
    toolsLabel: 'Platforms',
    tools: ['Naukri', 'LinkedIn', 'Apna', 'WorkIndia', 'Monster'],
  },
  {
    id: 'quess-intern',
    title: 'Human Resources Intern',
    company: 'Quess Corp Limited',
    location: 'New Delhi',
    duration: 'September 2024 – October 2024',
    description: 'Supported recruitment operations and HR administrative activities.',
    responsibilities: [
      'Candidate sourcing and screening.',
      'Interview scheduling.',
      'Candidate communication.',
      'Recruitment documentation.',
      'HR administrative support.',
    ],
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    id: 'generalist',
    title: 'HR Generalist Operations',
    iconKey: 'operations',
    items: [
      'Employee Lifecycle Management',
      'HR Administration',
      'Employee Onboarding',
      'Employee Offboarding',
      'HR Documentation',
      'Employee Relations',
    ],
  },
  {
    id: 'talent',
    title: 'Talent Acquisition',
    iconKey: 'talent',
    items: [
      'End-to-End Recruitment',
      'Candidate Sourcing',
      'Screening and Shortlisting',
      'Interview Coordination',
      'Salary Negotiation',
      'Offer Management',
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll and Compliance',
    iconKey: 'payroll',
    items: [
      'Payroll Coordination',
      'Payroll Validation',
      'ESIC Registration',
      'PF Enrollment',
      'UAN Creation',
      'Insurance Coordination',
    ],
  },
  {
    id: 'experience',
    title: 'Employee Experience',
    iconKey: 'experience',
    items: [
      'Employee Engagement',
      'Grievance Handling',
      'Employee Support',
      'Employee Orientation',
      'Workplace Coordination',
    ],
  },
  {
    id: 'technology',
    title: 'HR Technology',
    iconKey: 'technology',
    items: ['Keka', 'Zoho', 'greytHR', 'Oracle HRMS', 'TALLITE', 'ATS and HRIS'],
  },
  {
    id: 'admin',
    title: 'HR Administration',
    iconKey: 'admin',
    items: [
      'Employee Documentation',
      'HR Reporting',
      'Joining Trackers',
      'Employee Database Management',
      'Vendor Coordination',
      'Biometric Administration',
    ],
  },
];

export const TOOLS_AND_TECH: ToolItem[] = [
  { name: 'Keka', category: 'HRMS & Systems', monogram: 'KK' },
  { name: 'Zoho', category: 'HRMS & Systems', monogram: 'ZH' },
  { name: 'greytHR', category: 'HRMS & Systems', monogram: 'GH' },
  { name: 'Oracle HRMS', category: 'HRMS & Systems', monogram: 'OR' },
  { name: 'TALLITE', category: 'HRMS & Systems', monogram: 'TL' },
  { name: 'Microsoft Excel', category: 'Productivity', monogram: 'XL' },
  { name: 'Naukri', category: 'Recruitment Platforms', monogram: 'NK' },
  { name: 'LinkedIn', category: 'Recruitment Platforms', monogram: 'IN' },
  { name: 'Apna', category: 'Recruitment Platforms', monogram: 'AP' },
  { name: 'WorkIndia', category: 'Recruitment Platforms', monogram: 'WI' },
  { name: 'Monster', category: 'Recruitment Platforms', monogram: 'MN' },
  { name: 'ATS / HRIS Platforms', category: 'HRMS & Systems', monogram: 'HR' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mba',
    degree: 'Master of Business Administration (MBA)',
    specialization: 'Human Resources and Marketing',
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
];

export const STRENGTHS: string[] = [
  'Employee-Centric Approach',
  'Effective Communication',
  'HR Documentation and Administration',
  'Recruitment Coordination',
  'Cross-Functional Collaboration',
  'Problem-Solving',
  'Organizational Coordination',
  'Attention to Detail',
];

export const LANGUAGES: string[] = ['English', 'Hindi', 'Punjabi'];

import type { ProfileData } from '../types/profile';

/**
 * Fallback profile data matching supabase/schema.sql.
 * Used when Supabase environment variables are not yet configured locally.
 * Once Supabase is connected, the public site dynamically loads the 'published'
 * row directly from the database.
 */
export const SEED_PROFILE: ProfileData = {
  fullName: 'Mahak Tripathi',
  brandLabel: 'MAHAK TRIPATHI',
  initials: 'MT',
  designation: 'HR Generalist',
  professionalHeadline: 'HR Generalist | HR Operations & Talent Acquisition',
  currentCompany: 'Javi Systems India Pvt. Ltd.',
  currentLocation: 'India',
  email: 'tripathimahak5@gmail.com',
  phoneDisplay: '+91 83030 20725',
  phoneHref: '+918303020725',
  linkedinUrl: 'https://linkedin.com/in/mahak-tripathi-aqmba-648220313',
  socialLinks: [],
  profilePhotoUrl: '',
  profilePhotoPath: '',
  profilePhotoPosition: { x: 50, y: 25 },
  professionalSummary:
    'MBA-qualified Human Resources professional with hands-on experience in HR Generalist Operations, Talent Acquisition and Employee Lifecycle Management.',
  aboutSubheading: 'People-focused. Process-driven. Growth-oriented.',
  aboutDescription:
    'I am Mahak Tripathi, an MBA-qualified Human Resources professional with practical experience across HR Generalist Operations, Talent Acquisition and employee lifecycle management.\n\nMy professional experience has allowed me to work across multiple HR functions, including employee onboarding, recruitment, payroll coordination, HR documentation, employee relations, statutory compliance support and HR administration.\n\nI have developed practical exposure to HR systems such as Keka, Zoho, greytHR and Oracle HRMS, along with recruitment platforms and employee management processes.\n\nI enjoy working at the intersection of people and processes, contributing to organized HR operations, positive employee experiences and efficient workplace administration.',
  careerObjective:
    'My professional objective is to continue developing as a versatile HR professional while contributing meaningfully to organizational growth and employee well-being.',
  professionalIntroduction:
    "Hello, I'm Mahak Tripathi — an MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. I believe effective human resource management is built on strong people relationships, structured processes and continuous organizational development.",
  expertiseTags: [
    'HR Generalist Operations',
    'Talent Acquisition',
    'Employee Lifecycle Management',
    'Onboarding & Offboarding',
    'Payroll Coordination',
    'HR Administration',
    'Statutory Compliance Support',
    'Employee Relations',
  ],
  careerInterests: [
    'HR Operations',
    'Talent Acquisition',
    'Employee Experience',
    'Organizational Development',
  ],
  employmentStatus: 'Currently Employed — HR Generalist',
  availableForOpportunities: false,
  availabilityText: 'Open to Exploring HR Opportunities',
  hero: {
    tagline: 'HR PROFESSIONAL  |  MBA',
    headline: 'Building Better Workplaces Through People, Processes & Purpose.',
    introParagraph:
      "Hello, I'm Mahak Tripathi — an MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. I believe effective human resource management is built on strong people relationships, structured processes and continuous organizational development.",
    primaryButtonText: 'Explore My Experience',
    secondaryButtonText: "Let's Connect",
    showHeroPhoto: true,
    heroPhotoUrl: '',
    heroPhotoPath: '',
    heroPhotoPosition: { x: 50, y: 25 },
  },
  footerRole: 'Mahak Tripathi | Human Resources Professional',
  footerTagline: 'People. Processes. Possibilities.',
};

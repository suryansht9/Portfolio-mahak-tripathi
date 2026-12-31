export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface PhotoPosition {
  x: number; // 0 - 100 percentage for object-position X
  y: number; // 0 - 100 percentage for object-position Y
}

export interface HeroCustomization {
  tagline: string;
  headline: string;
  introParagraph: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  resumeButtonText?: string;
  showHeroPhoto: boolean;
  heroPhotoUrl: string;
  heroPhotoPath: string;
  heroPhotoPosition: PhotoPosition;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  location?: string;
  duration: string;
  current?: boolean;
  logoUrl?: string;
  description: string;
  responsibilities: string[];
  toolsLabel?: string;
  tools?: string[];
}

export type ExpertiseIconKey =
  | 'operations'
  | 'lifecycle'
  | 'talent'
  | 'payroll'
  | 'experience'
  | 'technology'
  | 'admin';

export interface ExpertiseCategory {
  id: string;
  title: string;
  description: string;
  iconKey: ExpertiseIconKey;
  items: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description?: string;
  skills: string[];
}

export interface ContributionItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'lifecycle' | 'operations' | 'compliance' | 'talent';
}

export interface EducationEntry {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  year: string;
  result: string;
  logoUrl?: string;
}

export interface ResumeInfo {
  url: string;
  path: string;
  displayName: string;
  fileName: string;
  updatedAt: string;
}

export interface SeoSettings {
  pageTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
}

export interface ProfileData {
  // 1. Personal Profile
  fullName: string;
  brandLabel: string;
  initials: string;
  designation: string;
  professionalHeadline: string;
  currentCompany: string;
  currentLocation: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  showPhonePublicly?: boolean;
  linkedinUrl: string;
  socialLinks: SocialLink[];

  // 2. Profile Photo
  profilePhotoUrl: string;
  profilePhotoPath: string;
  profilePhotoPosition: PhotoPosition;

  // 3. Professional Profile
  professionalSummary: string;
  aboutSubheading: string;
  aboutDescription: string;
  careerObjective: string;
  professionalIntroduction: string;
  expertiseTags: string[];
  careerInterests: string[];
  employmentStatus: string;
  availableForOpportunities: boolean;
  availabilityText: string;

  // 4. Hero Customization
  hero: HeroCustomization;

  // 5. Footer metadata derived cleanly from profile
  footerRole: string;
  footerTagline: string;

  // 6. Extended structured portfolio sections (stored inside existing site_profile.data JSONB)
  experiences?: ExperienceEntry[];
  expertiseCategories?: ExpertiseCategory[];
  skillCategories?: SkillCategory[];
  contributions?: ContributionItem[];
  education?: EducationEntry[];
  resume?: ResumeInfo;
  seo?: SeoSettings;
  lastPublishedAt?: string;
}

export interface StoredProfileRecord {
  id: 'published' | 'draft';
  data: ProfileData;
  updated_at: string;
  updated_by?: string | null;
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'MT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function sanitizePhoneHref(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function safeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (/^(https?:\/\/|mailto:|tel:|data:application\/pdf)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

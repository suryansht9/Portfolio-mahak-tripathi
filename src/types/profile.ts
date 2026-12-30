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
  showHeroPhoto: boolean;
  heroPhotoUrl: string;
  heroPhotoPath: string;
  heroPhotoPosition: PhotoPosition;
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
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

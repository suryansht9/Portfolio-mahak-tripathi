import { Linkedin, Mail, Settings } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { type ProfileData, safeUrl } from '../types/profile';

interface FooterProps {
  profileOverride?: ProfileData;
  onOpenAdmin?: () => void;
}

export function Footer({ profileOverride, onOpenAdmin }: FooterProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0E2038] py-10 text-[#CBD7E6]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
        <div>
          <p className="font-heading text-sm font-semibold text-white">{profile.footerRole}</p>
          <p className="mt-1 text-xs tracking-[0.14em] text-[#9DC0E0] uppercase">
            {profile.footerTagline}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={safeUrl(profile.linkedinUrl)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#CBD7E6] transition-colors hover:border-[#6D9BC4] hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#CBD7E6] transition-colors hover:border-[#6D9BC4] hover:bg-white/10 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Admin Panel"
              title="Profile Admin Panel"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-[#9DC0E0] transition-colors hover:border-[#6D9BC4] hover:bg-white/10 hover:text-white"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
          )}
        </div>

        <p className="text-xs text-[#8DA2BA]">
          &copy; {year} {profile.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { Linkedin, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0E2038] py-10 text-[#CBD7E6]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
        <div>
          <p className="font-heading text-sm font-semibold text-white">{SITE_INFO.footerRole}</p>
          <p className="mt-1 text-xs tracking-[0.14em] text-[#9DC0E0] uppercase">
            {SITE_INFO.footerTagline}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SITE_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#CBD7E6] transition-colors hover:border-[#6D9BC4] hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE_INFO.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#CBD7E6] transition-colors hover:border-[#6D9BC4] hover:bg-white/10 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="text-xs text-[#8DA2BA]">
          &copy; {year} {SITE_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

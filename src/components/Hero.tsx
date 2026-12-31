import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { type ProfileData, safeUrl } from '../types/profile';

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((module) => ({ default: module.HeroScene3D }))
);

interface HeroProps {
  profileOverride?: ProfileData;
  previewMode?: boolean;
}

const HERO_HIGHLIGHTS = [
  { label: 'HR Operations', detail: 'Onboarding, payroll & records' },
  { label: 'Talent Acquisition', detail: 'Sourcing, screening & offers' },
  { label: 'Employee Lifecycle Management', detail: 'From joining to exit support' },
];

export function Hero({ profileOverride, previewMode = false }: HeroProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const prefersReducedMotion = useReducedMotion() ?? false;

  const activePhotoUrl = profile.hero.showHeroPhoto
    ? profile.hero.heroPhotoUrl || profile.profilePhotoUrl
    : '';
  const activePhotoPosition = profile.hero.heroPhotoUrl
    ? profile.hero.heroPhotoPosition
    : profile.profilePhotoPosition;

  const resumeUrl = profile.resume?.url?.trim() || '';
  const resumeLabel = profile.hero.resumeButtonText?.trim() || 'Download Resume';

  const scrollToSection = (id: string) => {
    if (previewMode) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className={`relative flex items-center overflow-hidden bg-[#F7F9FC] ${
        previewMode ? 'min-h-[620px] py-16' : 'min-h-screen pt-24 pb-16 lg:pt-20 lg:pb-20'
      }`}
    >
      {/* Subtle architectural grid & soft ambient tone */}
      <div
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="bg-soft-radial pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#D8E5F2] bg-white px-4 py-1.5 shadow-sm"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#4779A8]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#142B49]">
              {profile.fullName}
            </span>
            <span className="text-[#CBD7E6]" aria-hidden="true">
              |
            </span>
            <span className="text-[11px] font-medium tracking-[0.06em] text-[#4779A8]">
              {profile.designation}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[2.2rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#142B49] sm:text-5xl lg:text-[3.4rem]"
          >
            {profile.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-[1.75] text-[#556272] sm:text-[1.05rem]"
          >
            {profile.hero.introParagraph || profile.professionalIntroduction}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B49] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203F63] hover:shadow-md hover:shadow-[#142B49]/15 focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
            >
              <span>{profile.hero.primaryButtonText || 'Explore My Experience'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {resumeUrl && !previewMode ? (
              <a
                href={safeUrl(resumeUrl)}
                download={profile.resume?.fileName || `${profile.fullName.replace(/\s+/g, '-')}-Resume.pdf`}
                target={resumeUrl.startsWith('data:') ? undefined : '_blank'}
                rel={resumeUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#142B49] bg-white px-5 py-3 text-sm font-semibold text-[#142B49] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EEF3F9] focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
              >
                <Download className="h-4 w-4 text-[#4779A8] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>{resumeLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#142B49] bg-white px-5 py-3 text-sm font-semibold text-[#142B49] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EEF3F9] focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
              >
                <Download className="h-4 w-4 text-[#4779A8] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>{resumeLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBD7E6] bg-white px-5 py-3 text-sm font-medium text-[#142B49] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4779A8] hover:bg-[#EEF3F9]/60 focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
            >
              <span>{profile.hero.secondaryButtonText || "Let's Connect"}</span>
              <ArrowDownRight className="h-4 w-4 text-[#4779A8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </motion.div>

          {profile.availableForOpportunities && profile.availabilityText && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8E5F2] bg-[#EEF3F9] px-3.5 py-1 text-xs font-medium text-[#142B49]"
            >
              <span className="h-2 w-2 rounded-full bg-[#4779A8]" aria-hidden="true" />
              {profile.availabilityText}
            </motion.p>
          )}

          {/* Three Compact Professional Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid max-w-2xl grid-cols-1 gap-3 border-t border-[#E3E9F2] pt-6 sm:grid-cols-3 sm:gap-4"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E3E9F2] bg-white px-4 py-3.5 shadow-sm"
              >
                <p className="font-heading text-xs font-bold text-[#142B49]">{item.label}</p>
                <p className="mt-1 text-xs leading-snug text-[#697586]">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Portrait Frame with Subtle 3D Backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[340px] w-full max-w-[480px] items-center justify-center sm:h-[420px] lg:col-span-5 lg:h-[480px] lg:max-w-none"
        >
          {/* Ambient 3D Network Backdrop */}
          <div
            className={`pointer-events-none absolute inset-0 ${
              activePhotoUrl ? 'opacity-30' : 'opacity-100'
            }`}
          >
            <div
              className="absolute inset-6 rounded-full border border-[#D8E5F2]/80 bg-white/40"
              aria-hidden="true"
            />
            {!previewMode && (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="h-44 w-44 rounded-full border border-[#D8E5F2] bg-white/50" />
                  </div>
                }
              >
                <HeroScene3D reducedMotion={prefersReducedMotion} />
              </Suspense>
            )}
          </div>

          {/* Authentic Uploaded Profile Photograph */}
          {activePhotoUrl && (
            <div className="relative z-10 aspect-[4/5] w-[240px] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl shadow-[#142B49]/12 ring-1 ring-[#D8E5F2] sm:w-[285px] lg:w-[310px]">
              <img
                src={activePhotoUrl}
                alt={`${profile.fullName} — ${profile.designation}`}
                className="h-full w-full object-cover"
                loading="eager"
                style={{
                  objectPosition: `${activePhotoPosition.x}% ${activePhotoPosition.y}%`,
                }}
              />
            </div>
          )}

          {/* Subtle role caption */}
          {activePhotoUrl && profile.currentCompany && (
            <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#E3E9F2] bg-white/95 px-4 py-1.5 shadow-sm sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4779A8]" />
              <span className="text-[11px] font-semibold text-[#142B49]">
                {profile.currentCompany}
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

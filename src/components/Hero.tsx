import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import type { ProfileData } from '../types/profile';

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((module) => ({ default: module.HeroScene3D }))
);

interface HeroProps {
  profileOverride?: ProfileData;
  previewMode?: boolean;
}

export function Hero({ profileOverride, previewMode = false }: HeroProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const prefersReducedMotion = useReducedMotion() ?? false;

  const activePhotoUrl =
    profile.hero.showHeroPhoto
      ? profile.hero.heroPhotoUrl || profile.profilePhotoUrl
      : '';
  const activePhotoPosition = profile.hero.heroPhotoUrl
    ? profile.hero.heroPhotoPosition
    : profile.profilePhotoPosition;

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
      {/* Subtle architectural grid & soft ambient glow */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="bg-soft-radial pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-10%] top-[15%] h-[520px] w-[520px] rounded-full bg-[#4779A8]/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D8E5F2] bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#4779A8]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#142B49]">
              {profile.hero.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[2.35rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#142B49] sm:text-5xl lg:text-[3.55rem]"
          >
            {profile.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-[1.75] text-[#697586] sm:text-[1.0625rem]"
          >
            {profile.hero.introParagraph || profile.professionalIntroduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#142B49] px-6 py-3.5 text-sm font-medium text-white shadow-md shadow-[#142B49]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203F63] hover:shadow-lg hover:shadow-[#142B49]/20 focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
            >
              <span>{profile.hero.primaryButtonText}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD7E6] bg-white px-6 py-3.5 text-sm font-medium text-[#142B49] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4779A8] hover:bg-[#EEF3F9]/60 focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
            >
              <span>{profile.hero.secondaryButtonText}</span>
              <ArrowDownRight className="h-4 w-4 text-[#4779A8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </motion.div>

          {profile.availableForOpportunities && profile.availabilityText && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#697586]"
            >
              <span className="h-2 w-2 rounded-full bg-[#4779A8]" aria-hidden="true" />
              {profile.availabilityText}
            </motion.p>
          )}

          {/* Minimal focus pillars bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-[#E3E9F2] pt-6 sm:gap-6"
          >
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#4779A8]">
                Role
              </p>
              <p className="mt-1 text-xs leading-snug text-[#697586] sm:text-sm">
                {profile.designation}
              </p>
            </div>
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#4779A8]">
                Organization
              </p>
              <p className="mt-1 text-xs leading-snug text-[#697586] sm:text-sm">
                {profile.currentCompany}
              </p>
            </div>
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#4779A8]">
                Location
              </p>
              <p className="mt-1 text-xs leading-snug text-[#697586] sm:text-sm">
                {profile.currentLocation}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Network Visual + Optional Authentic Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[340px] w-full max-w-[520px] items-center justify-center sm:h-[420px] lg:col-span-5 lg:h-[500px] lg:max-w-none"
        >
          {/* Ambient 3D Network Backdrop */}
          <div
            className={`pointer-events-none absolute inset-0 ${activePhotoUrl ? 'opacity-45' : 'opacity-100'}`}
          >
            <div
              className="absolute inset-6 rounded-full border border-[#D8E5F2]/70 bg-white/35 backdrop-blur-[2px]"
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

          {/* Dynamic Uploaded Profile/Hero Photograph */}
          {activePhotoUrl && (
            <div className="relative z-10 aspect-[4/5] w-[240px] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl shadow-[#142B49]/15 sm:w-[290px] lg:w-[310px]">
              <img
                src={activePhotoUrl}
                alt={profile.fullName}
                className="h-full w-full object-cover"
                style={{
                  objectPosition: `${activePhotoPosition.x}% ${activePhotoPosition.y}%`,
                }}
              />
            </div>
          )}

          {/* Subtle minimal floating caption chips */}
          <div className="pointer-events-none hidden sm:flex absolute left-2 top-12 z-20 items-center gap-2 rounded-full border border-[#E3E9F2] bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#142B49]" />
            <span className="text-[11px] font-medium text-[#202A35]">Employee Lifecycle</span>
          </div>
          <div className="pointer-events-none hidden sm:flex absolute bottom-12 right-2 z-20 items-center gap-2 rounded-full border border-[#E3E9F2] bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4779A8]" />
            <span className="text-[11px] font-medium text-[#202A35]">Structured HR Processes</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

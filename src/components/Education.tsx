import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

interface EducationProps {
  profileOverride?: ProfileData;
}

export function Education({ profileOverride }: EducationProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const education =
    profile.education && profile.education.length > 0
      ? profile.education
      : SEED_PROFILE.education ?? [];

  return (
    <section id="education" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="EDUCATIONAL BACKGROUND"
          title="Academic foundation in management and sciences."
        />

        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Subtle connecting line on large screens */}
          <div
            className="pointer-events-none hidden lg:block absolute left-10 right-10 top-1/2 h-px bg-[#E3E9F2]"
            aria-hidden="true"
          />

          {education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.52,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="corporate-card relative overflow-hidden rounded-2xl p-7 sm:p-9 hover:-translate-y-1"
            >
              {/* Subtle top navy accent bar */}
              <div
                className={`absolute left-0 right-0 top-0 h-1 ${
                  idx === 0 ? 'bg-[#142B49]' : 'bg-[#4779A8]'
                }`}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D8E5F2] bg-[#EEF3F9] text-[#142B49]">
                  {edu.logoUrl ? (
                    <img
                      src={edu.logoUrl}
                      alt={`${edu.institution} logo`}
                      className="h-full w-full object-contain p-1.5"
                    />
                  ) : (
                    <GraduationCap className="h-6 w-6" />
                  )}
                </div>
                <span className="rounded-full border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-1 text-xs font-semibold text-[#142B49]">
                  {edu.year}
                </span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-bold text-[#142B49] sm:text-[1.35rem]">
                {edu.degree}
              </h3>

              {edu.specialization && (
                <p className="mt-2 text-sm font-medium text-[#4779A8]">
                  Specialization: {edu.specialization}
                </p>
              )}

              <p className="mt-3 text-[0.95rem] text-[#4C5868]">{edu.institution}</p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#EEF3F9] px-3.5 py-2 text-xs font-semibold text-[#142B49]">
                <Award className="h-4 w-4 text-[#4779A8]" />
                <span>Result: {edu.result}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

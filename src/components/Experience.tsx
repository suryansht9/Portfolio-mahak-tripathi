import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  profileOverride?: ProfileData;
}

export function Experience({ profileOverride }: ExperienceProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const experiences =
    profile.experiences && profile.experiences.length > 0
      ? profile.experiences
      : SEED_PROFILE.experiences ?? [];

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const first = experiences[0];
    return first ? { [first.id]: true } : {};
  });

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="relative bg-[#F7F9FC] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="Career timeline across HR operations, employee lifecycle and talent acquisition."
          subtitle="Click any role to expand or collapse key responsibilities."
        />

        <div className="relative mt-16">
          {/* Vertical Navy Timeline Line */}
          <div
            className="absolute left-[15px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#142B49] via-[#4779A8]/60 to-[#D8E5F2] sm:left-[23px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const isExpanded = Boolean(expandedIds[exp.id]);
              const initials = exp.company
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0])
                .join('')
                .toUpperCase();

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.06, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-[7px] top-7 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 sm:left-[15px] ${
                      exp.current
                        ? 'border-[#142B49] bg-[#4779A8] shadow-[0_0_0_5px_rgba(71,121,168,0.16)]'
                        : 'border-[#142B49] bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {!exp.current && <span className="h-1.5 w-1.5 rounded-full bg-[#142B49]" />}
                  </div>

                  {/* Experience Card */}
                  <article className="corporate-card rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-4">
                        {/* Company Logo or Clean Monogram */}
                        <div className="hidden h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D8E5F2] bg-[#EEF3F9] font-heading text-xs font-bold tracking-wider text-[#142B49] sm:flex">
                          {exp.logoUrl ? (
                            <img
                              src={exp.logoUrl}
                              alt={`${exp.company} logo`}
                              className="h-full w-full object-contain p-1.5"
                            />
                          ) : (
                            initials
                          )}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4779A8]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {exp.current && (
                              <span className="rounded-full border border-[#D8E5F2] bg-[#EEF3F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#142B49]">
                                Current Position
                              </span>
                            )}
                          </div>

                          <h3 className="mt-1.5 font-heading text-xl font-bold text-[#142B49] sm:text-2xl">
                            {exp.title}
                          </h3>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#203F63]">
                            <span className="inline-flex items-center gap-1.5">
                              <Briefcase className="h-4 w-4 text-[#4779A8]" />
                              {exp.company}
                            </span>
                            {exp.location && (
                              <span className="inline-flex items-center gap-1.5 text-[#697586]">
                                <MapPin className="h-4 w-4 text-[#4779A8]" />
                                {exp.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 md:flex-col md:items-end">
                        <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#E3E9F2] bg-[#F7F9FC] px-3.5 py-1.5 text-xs font-semibold text-[#203F63] sm:text-sm">
                          <Calendar className="h-3.5 w-3.5 text-[#4779A8]" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </div>

                    {exp.description && (
                      <p className="mt-5 border-t border-[#EDF1F7] pt-5 text-[0.95rem] leading-relaxed text-[#4C5868]">
                        {exp.description}
                      </p>
                    )}

                    {/* Expand / Collapse Toggle */}
                    {exp.responsibilities.length > 0 && (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(exp.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-3.5 py-2 text-xs font-semibold text-[#142B49] transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
                        >
                          <span>
                            {isExpanded ? 'Hide Responsibilities' : 'View Responsibilities'} (
                            {exp.responsibilities.length})
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#4779A8] transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
                                {exp.responsibilities.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202A35]"
                                  >
                                    <span
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4779A8]"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {exp.tools && exp.tools.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EDF1F7] pt-4">
                        <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#697586]">
                          {exp.toolsLabel ?? 'Systems'}:
                        </span>
                        {exp.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-[#D8E5F2] bg-[#EEF3F9]/80 px-2.5 py-1 text-xs font-medium text-[#142B49]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

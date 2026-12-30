import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="relative bg-[#F7F9FC] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="PROFESSIONAL JOURNEY"
          title="Practical experience across recruitment, HR operations and employee management."
        />

        <div className="relative mt-16">
          {/* Vertical Navy Timeline Line */}
          <div
            className="absolute left-[15px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#142B49] via-[#4779A8]/60 to-[#D8E5F2] sm:left-[23px]"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.08, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-[7px] top-7 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 sm:left-[15px] ${
                    exp.current
                      ? 'border-[#142B49] bg-[#4779A8] shadow-[0_0_0_5px_rgba(71,121,168,0.18)]'
                      : 'border-[#142B49] bg-white'
                  }`}
                  aria-hidden="true"
                >
                  {!exp.current && <span className="h-1.5 w-1.5 rounded-full bg-[#142B49]" />}
                </div>

                {/* Experience Card */}
                <article className="corporate-card rounded-2xl p-6 sm:p-8 lg:p-9">
                  <div className="flex flex-col gap-4 border-b border-[#EDF1F7] pb-6 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4779A8]">
                          Experience 0{idx + 1}
                        </span>
                        {exp.current && (
                          <span className="rounded-full bg-[#EEF3F9] px-3 py-0.5 text-[11px] font-semibold text-[#142B49]">
                            Current Role
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-heading text-xl font-bold text-[#142B49] sm:text-2xl">
                        {exp.title}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-medium text-[#203F63]">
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

                    <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#E3E9F2] bg-[#F7F9FC] px-3.5 py-2 text-xs font-medium text-[#203F63] sm:text-sm">
                      <Calendar className="h-4 w-4 text-[#4779A8]" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <p className="mt-6 text-[0.95rem] leading-relaxed text-[#4C5868]">
                    {exp.description}
                  </p>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#697586]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3.5 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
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
                  </div>

                  {exp.tools && exp.tools.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#EDF1F7] pt-5">
                      <span className="mr-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#697586]">
                        {exp.toolsLabel ?? 'Technology'}:
                      </span>
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[#D8E5F2] bg-[#EEF3F9]/80 px-3 py-1 text-xs font-medium text-[#142B49]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

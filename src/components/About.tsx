import { motion } from 'framer-motion';
import { useProfile } from '../context/ProfileContext';
import { ABOUT_HIGHLIGHTS } from '../data/portfolio';
import type { ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  profileOverride?: ProfileData;
}

export function About({ profileOverride }: AboutProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;

  const paragraphs = profile.aboutDescription
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="about" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="ABOUT ME" title={profile.aboutSubheading} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5 text-[0.98rem] leading-[1.8] text-[#4C5868]"
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {profile.careerObjective && <p>{profile.careerObjective}</p>}
            </motion.div>

            {/* Dynamic Expertise & Career Interests Pills */}
            {(profile.careerInterests.length > 0 || profile.employmentStatus) && (
              <div className="mt-8 border-t border-[#EDF1F7] pt-6">
                {profile.employmentStatus && (
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4779A8]">
                    {profile.employmentStatus}
                  </p>
                )}
                {profile.careerInterests.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.careerInterests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-[#D8E5F2] bg-[#F7F9FC] px-3.5 py-1 text-xs font-medium text-[#203F63]"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Highlight Cards */}
          <div className="flex flex-col justify-center gap-5 lg:col-span-5">
            {profile.profilePhotoUrl && (
              <div className="corporate-card flex items-center gap-4 rounded-2xl p-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D8E5F2]">
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: `${profile.profilePhotoPosition.x}% ${profile.profilePhotoPosition.y}%`,
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-[#142B49]">
                    {profile.fullName}
                  </p>
                  <p className="truncate text-xs font-medium text-[#4779A8]">
                    {profile.designation}
                  </p>
                  <p className="truncate text-xs text-[#697586]">{profile.currentCompany}</p>
                </div>
              </div>
            )}

            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card group relative overflow-hidden rounded-2xl p-6 sm:p-7 hover:-translate-y-1"
              >
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border border-[#D8E5F2] transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />
                <div className="relative flex items-start gap-5">
                  <span className="font-heading text-2xl font-bold tracking-tight text-[#4779A8]/85 transition-colors duration-300 group-hover:text-[#142B49]">
                    {item.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-lg font-bold text-[#142B49]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#697586]">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#EEF3F9] px-2.5 py-1 text-[11px] font-medium text-[#203F63]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  ClipboardList,
  Cpu,
  HeartHandshake,
  Layers,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ExpertiseIconKey, ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<ExpertiseIconKey, typeof BriefcaseBusiness> = {
  operations: BriefcaseBusiness,
  lifecycle: Layers,
  talent: UserPlus,
  payroll: ShieldCheck,
  experience: HeartHandshake,
  technology: Cpu,
  admin: ClipboardList,
};

interface ExpertiseProps {
  profileOverride?: ProfileData;
}

export function Expertise({ profileOverride }: ExpertiseProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const categories =
    profile.expertiseCategories && profile.expertiseCategories.length > 0
      ? profile.expertiseCategories
      : SEED_PROFILE.expertiseCategories ?? [];

  return (
    <section id="expertise" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="CORE CAPABILITIES"
          title="Professional Expertise"
          subtitle="Structured capabilities across generalist HR operations, employee lifecycle processes, talent acquisition and statutory coordination."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((area, idx) => {
            const Icon = ICON_MAP[area.iconKey] ?? BriefcaseBusiness;
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card group flex flex-col rounded-2xl p-7 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#142B49] transition-colors duration-300 group-hover:bg-[#142B49] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-xs font-semibold tracking-[0.18em] text-[#8B96A5]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-lg font-bold text-[#142B49]">
                  {area.title}
                </h3>

                {area.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[#697586]">{area.description}</p>
                )}

                <ul className="mt-4 space-y-2 border-t border-[#EDF1F7] pt-4">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#4C5868] transition-colors group-hover:text-[#202A35]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4779A8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

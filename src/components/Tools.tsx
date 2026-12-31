import { motion } from 'framer-motion';
import {
  Briefcase,
  Database,
  FileSpreadsheet,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS = [Database, SearchCheck, Briefcase, ShieldCheck, FileSpreadsheet];

interface ToolsProps {
  profileOverride?: ProfileData;
}

export function Tools({ profileOverride }: ToolsProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const skillCategories =
    profile.skillCategories && profile.skillCategories.length > 0
      ? profile.skillCategories
      : SEED_PROFILE.skillCategories ?? [];

  return (
    <section id="skills" className="relative bg-[#F7F9FC] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="SKILLS & TECHNOLOGIES"
          title="HR systems, recruitment platforms and operational capabilities."
          subtitle="Hands-on experience across HRMS tools, sourcing platforms, statutory documentation and HR reporting."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card flex flex-col rounded-2xl p-6 sm:p-7 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D8E5F2] bg-[#EEF3F9] text-[#142B49]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-bold text-[#142B49]">
                      {category.title}
                    </h3>
                    {category.description && (
                      <p className="mt-0.5 text-xs text-[#697586]">{category.description}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EDF1F7] pt-4">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-3 py-1.5 text-xs font-medium text-[#142B49] transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

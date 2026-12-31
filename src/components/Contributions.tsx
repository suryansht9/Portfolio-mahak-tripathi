import { motion } from 'framer-motion';
import { BriefcaseBusiness, Layers, ShieldCheck, UserPlus } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ContributionItem, ProfileData } from '../types/profile';
import { SectionHeader } from './SectionHeader';

const CONTRIBUTION_ICONS: Record<ContributionItem['iconKey'], typeof Layers> = {
  lifecycle: Layers,
  operations: BriefcaseBusiness,
  compliance: ShieldCheck,
  talent: UserPlus,
};

interface ContributionsProps {
  profileOverride?: ProfileData;
}

export function Contributions({ profileOverride }: ContributionsProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const items =
    profile.contributions && profile.contributions.length > 0
      ? profile.contributions
      : SEED_PROFILE.contributions ?? [];

  return (
    <section id="contributions" className="relative bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="VALUE DELIVERED"
          title="Professional Contributions"
          subtitle="Core areas of day-to-day operational support across the organizations I have been part of."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = CONTRIBUTION_ICONS[item.iconKey] ?? BriefcaseBusiness;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card group flex flex-col rounded-2xl p-6 hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#142B49] transition-colors duration-300 group-hover:bg-[#142B49] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-heading text-base font-bold text-[#142B49]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#556272]">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

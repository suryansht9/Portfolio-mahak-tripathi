import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  ClipboardList,
  Cpu,
  HeartHandshake,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { EXPERTISE_AREAS, type ExpertiseItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<ExpertiseItem['iconKey'], typeof BriefcaseBusiness> = {
  operations: BriefcaseBusiness,
  talent: UserPlus,
  payroll: ShieldCheck,
  experience: HeartHandshake,
  technology: Cpu,
  admin: ClipboardList,
};

export function Expertise() {
  return (
    <section id="expertise" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="AREAS OF EXPERTISE"
          title="A comprehensive understanding of essential HR functions."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_AREAS.map((area, idx) => {
            const Icon = ICON_MAP[area.iconKey];
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card group flex flex-col rounded-2xl p-7 hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#142B49] transition-colors duration-300 group-hover:bg-[#142B49] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-xs font-semibold tracking-[0.18em] text-[#8B96A5]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-lg font-bold text-[#142B49]">
                  {area.title}
                </h3>

                <ul className="mt-4 space-y-2.5 border-t border-[#EDF1F7] pt-4">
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

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { STRENGTHS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Strengths() {
  return (
    <section className="relative bg-[#F7F9FC] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="WHAT I BRING TO AN ORGANIZATION"
              title="Core professional strengths grounded in collaboration and precision."
              subtitle="Balanced execution across people-facing HR responsibilities and structured operational coordination."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {STRENGTHS.map((strength, idx) => (
              <motion.div
                key={strength}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card flex items-center gap-3.5 rounded-xl px-5 py-4 hover:-translate-y-0.5"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4779A8]" />
                <span className="text-sm font-medium text-[#142B49] sm:text-[0.95rem]">
                  {strength}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

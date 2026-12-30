import { motion } from 'framer-motion';
import { TOOLS_AND_TECH } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Tools() {
  return (
    <section id="skills" className="relative bg-[#F7F9FC] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="TOOLS & TECHNOLOGIES"
          title="HR systems, recruitment platforms and operational tools."
          subtitle="Hands-on exposure across modern HRIS, payroll, employee management, and talent sourcing platforms."
          align="center"
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {TOOLS_AND_TECH.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: (idx % 4) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="corporate-card group flex items-center gap-4 rounded-xl p-5 hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D8E5F2] bg-[#EEF3F9] font-heading text-xs font-bold tracking-wider text-[#142B49] transition-colors duration-300 group-hover:border-[#142B49] group-hover:bg-[#142B49] group-hover:text-white">
                {tool.monogram}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-heading text-sm font-bold text-[#142B49] sm:text-[0.95rem]">
                  {tool.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-[#697586]">{tool.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

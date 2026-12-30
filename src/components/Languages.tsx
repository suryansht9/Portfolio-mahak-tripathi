import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { LANGUAGES } from '../data/portfolio';

export function Languages() {
  return (
    <section className="border-t border-[#E3E9F2] bg-white py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#142B49]">
            <Globe2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4779A8]">
              LANGUAGES
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#142B49]">
              Languages Spoken
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {LANGUAGES.map((lang, idx) => (
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D8E5F2] bg-[#F7F9FC] px-6 py-2.5 text-sm font-semibold text-[#142B49]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4779A8]" aria-hidden="true" />
              {lang}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

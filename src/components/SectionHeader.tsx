import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          light ? 'text-[#9DC0E0]' : 'text-[#4779A8]'
        }`}
      >
        <span
          className={`h-px w-8 ${light ? 'bg-[#9DC0E0]/60' : 'bg-[#4779A8]/60'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`font-heading text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          light ? 'text-white' : 'text-[#142B49]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            light ? 'text-[#CBD7E6]' : 'text-[#697586]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

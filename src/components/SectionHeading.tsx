import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  variant = 'dark',
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  variant?: 'dark' | 'light';
}) {
  const isDark = variant === 'dark';

  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
          isDark
            ? 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300'
            : 'border-indigo-200 bg-indigo-50 text-indigo-700'
        }`}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
          isDark ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className={`mt-4 text-base leading-relaxed sm:text-[1.05rem] ${
            isDark ? 'text-slate-300/90' : 'text-ink-600'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

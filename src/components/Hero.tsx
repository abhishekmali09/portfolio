import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { ArrowDown, ArrowUpRight, Mail, Terminal } from 'lucide-react';
import { heroStats, profile } from '../data';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 0.7], [0, -40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.15]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian-950 text-white"
    >
      {/* Atmospheric layered backdrop */}
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% -8%, rgba(99, 102, 241, 0.28), transparent 62%), radial-gradient(ellipse 50% 40% at 85% 35%, rgba(139, 92, 246, 0.16), transparent 65%), radial-gradient(ellipse 45% 40% at 15% 70%, rgba(52, 211, 153, 0.08), transparent 65%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian-950 to-transparent" />

      {/* Main hero content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-12 text-center sm:px-8"
      >
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse-dot" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs font-medium text-emerald-200">
            {profile.statusBadge}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
          className="mt-7 font-display text-[2.75rem] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl lg:text-[5rem]"
        >
          Hi, I&apos;m{' '}
          <span className="text-gradient-accent">{profile.name}</span>
        </motion.h1>

        {/* Positioning line */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          className="mt-4 inline-flex items-center gap-2 font-mono text-sm font-medium text-indigo-200 sm:text-base"
        >
          <Terminal size={16} className="text-indigo-400" />
          {profile.headline}
        </motion.p>

        {/* Concise summary */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* Focus pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
        >
          {profile.heroRoles.map((role) => (
            <span
              key={role}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
            >
              {role}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollTo('projects')}
            className="btn-primary-dark"
          >
            View Projects
            <ArrowUpRight size={16} />
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="btn-secondary-dark"
          >
            Get in Touch
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
          className="mt-7 flex items-center justify-center gap-3"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
            aria-label="GitHub profile"
          >
            <FaGithub size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
            aria-label="Send email"
          >
            <Mail size={16} />
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom quick-stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8"
      >
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-white/10 md:gap-0 md:p-0">
          {heroStats.map((stat) => (
            <div key={stat.label} className="md:px-6 md:py-4 text-left md:text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={() => scrollTo('about')}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition-colors duration-200 hover:text-white"
            aria-label="Scroll to About section"
          >
            Scroll
            <ArrowDown size={14} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}

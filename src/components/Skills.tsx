import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillFilters, skillGroups, type SkillCategoryFilter } from '../data';
import SectionHeading from './SectionHeading';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryFilter>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.filter === activeFilter);

  return (
    <section id="skills" className="section-dark-alt py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-45" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          variant="dark"
          eyebrow="Technical Skills"
          title={
            <>
              The <span className="text-gradient-accent">stack</span> I ship with
            </>
          }
          subtitle="Python and Generative AI at the core, backed by Java microservices, modern databases, and responsive frontends."
        />

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {skillFilters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  isActive ? 'text-obsidian-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillFilterPill"
                    className="absolute inset-0 -z-0 rounded-xl bg-white"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento skill grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, i) => {
            const Icon = group.icon;
            const spanClass =
              activeFilter === 'all' && group.featured ? 'sm:col-span-2 lg:col-span-2' : '';

            return (
              <motion.div
                key={group.title}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.05, ease: EASE }}
                className={`card-dark group p-6 ${spanClass} ${
                  group.featured ? 'border-indigo-400/30 bg-indigo-950/30' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                    <Icon size={20} />
                  </div>
                  {group.featured && (
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-indigo-200">
                      Core Focus
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{group.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`chip-dark ${
                        group.featured
                          ? 'border-indigo-300/20 bg-indigo-500/10 text-indigo-100 group-hover:border-indigo-300/35'
                          : 'group-hover:border-indigo-400/25 group-hover:text-white'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

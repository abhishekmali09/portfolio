import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experience } from '../data';
import SectionHeading from './SectionHeading';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Experience() {
  return (
    <section id="experience" className="section-light py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-light opacity-55" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          variant="light"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-gradient-light">shipped code</span>
            </>
          }
          subtitle="Hands-on engineering experience spanning AI workforce intelligence platforms and enterprise Spring Boot backends."
        />

        <div className="relative">
          {/* Vertical timeline rail */}
          <div className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-indigo-500 via-indigo-200 to-transparent sm:left-[19px]" />

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="relative pl-12 sm:pl-14"
              >
                {/* Timeline node */}
                <span
                  className={`absolute left-[8px] top-7 flex h-4 w-4 items-center justify-center rounded-full ring-4 sm:left-[12px] ${
                    exp.isCurrent
                      ? 'bg-emerald-500 ring-emerald-100'
                      : 'bg-indigo-600 ring-indigo-100'
                  }`}
                >
                  {exp.isCurrent && (
                    <span className="h-4 w-4 rounded-full bg-emerald-400/50 animate-pulse-dot" />
                  )}
                </span>

                <article
                  className={`card-light p-6 sm:p-8 ${
                    exp.isCurrent ? 'border-indigo-200/90' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            exp.isCurrent
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-indigo-200 bg-indigo-50 text-indigo-800'
                          }`}
                        >
                          {exp.isCurrent && (
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          )}
                          {exp.badge}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-ink-900 sm:text-2xl">
                        {exp.role}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-600">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink-800">
                          <Briefcase size={14} className="text-indigo-500" />
                          {exp.company}
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={14} className="text-slate-400" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-ink-700">
                      <Calendar size={13} className="text-indigo-500" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-700 sm:text-[0.95rem]">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="chip-light">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data';
import SectionHeading from './SectionHeading';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Education() {
  return (
    <section id="education" className="section-light py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-light opacity-55" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          variant="light"
          eyebrow="Education"
          title={
            <>
              Academic <span className="text-gradient-light">foundation</span>
            </>
          }
        />

        <div className="space-y-6">
          {education.map((edu) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: EASE }}
              className="card-light p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-800 sm:text-base">
                      {edu.institution}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-600 sm:text-sm">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={14} className="text-slate-400" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-700">
                        <Calendar size={13} className="text-indigo-500" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2">
                  <Award size={16} className="text-indigo-600" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-700/80">
                      GPA
                    </p>
                    <p className="font-display text-sm font-bold text-indigo-900">
                      {edu.gpa}
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm leading-relaxed text-ink-700">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

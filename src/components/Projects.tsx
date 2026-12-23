import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import {
  projectFilters,
  projects,
  type ProjectFilter,
  type ProjectItem,
} from '../data';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  const showFeatured = activeFilter === 'all' && filtered.some((p) => p.featured);
  const featuredProject = showFeatured ? filtered.find((p) => p.featured) : null;
  const gridProjects = featuredProject
    ? filtered.filter((p) => p.name !== featuredProject.name)
    : filtered;

  return (
    <section id="projects" className="section-dark py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-45" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          variant="dark"
          eyebrow="Selected Work"
          title={
            <>
              Featured <span className="text-gradient-accent">Projects</span>
            </>
          }
          subtitle="Production-minded AI copilots, FastMCP agent servers, event-driven microservices, and full-stack platforms."
        />

        {/* Filter bar */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {projectFilters.map((filter) => {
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
                    layoutId="projectFilterPill"
                    className="absolute inset-0 -z-0 rounded-xl bg-white"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured flagship project */}
        {featuredProject && (
          <div className="mb-8">
            <ProjectCard
              project={featuredProject}
              index={0}
              featured
              onSelect={setSelected}
            />
          </div>
        )}

        {/* Remaining projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {gridProjects.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Case study detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-obsidian-900 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-obsidian-950/80 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian-950">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-indigo-300">
                  <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 uppercase tracking-wider">
                    {selected.category}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400">{selected.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-200">
                  {selected.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selected.shortDescription}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Key Implementation Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Tech Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span key={tech} className="chip-dark">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selected.liveDemo && (
                    <a
                      href={selected.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-dark"
                    >
                      <ExternalLink size={15} />
                      Open Live Demo
                    </a>
                  )}
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark"
                  >
                    <FaGithub size={15} />
                    View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

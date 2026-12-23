import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { ProjectItem } from '../data';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function ProjectCard({
  project,
  index,
  featured = false,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  featured?: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="card-dark group overflow-hidden border-indigo-400/25 lg:grid lg:grid-cols-12"
      >
        {/* Image side */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-obsidian-900 text-left lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
          aria-label={`Open details for ${project.name}`}
        >
          <img
            src={project.image}
            alt={`${project.name} interface preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-obsidian-950/50" />
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-300/35 bg-obsidian-950/80 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200 backdrop-blur-md">
            <Sparkles size={12} className="text-indigo-300" />
            Featured Flagship
          </div>
        </button>

        {/* Content side */}
        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-indigo-300">
              <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 uppercase tracking-wider">
                {project.category}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-400">{project.year}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-indigo-200/90">
              {project.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
              {project.shortDescription}
            </p>

            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="chip-dark">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-dark !px-4 !py-2.5 !text-xs"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark !px-4 !py-2.5 !text-xs"
            >
              <FaGithub size={14} />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-medium text-indigo-300 transition-colors duration-200 hover:text-white"
            >
              Case Study
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.07, ease: EASE }}
      className="card-dark group flex flex-col overflow-hidden"
    >
      {/* Thumbnail */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-obsidian-900 text-left"
        aria-label={`Open details for ${project.name}`}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent" />
        <span className="absolute right-3.5 top-3.5 rounded-md border border-white/15 bg-obsidian-950/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
          {project.year}
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-md border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-indigo-300">
          {project.category}
        </span>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-white">
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-indigo-200/80">
          {project.tagline}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span key={tech} className="chip-dark">
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="chip-dark text-indigo-300">
              +{project.stack.length - 6}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-dark !px-3.5 !py-2 !text-xs"
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-dark !px-3.5 !py-2 !text-xs"
          >
            <FaGithub size={13} />
            GitHub
          </a>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-medium text-indigo-300 transition-colors duration-200 hover:text-white"
          >
            Details
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

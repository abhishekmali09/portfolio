import { Linkedin, Mail, ArrowUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { profile } from '../data';

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/10 bg-obsidian-950 py-10 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-2 font-display text-base font-bold tracking-tight"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-indigo-400/30 bg-indigo-500/15 font-mono text-[11px] font-semibold text-indigo-200">
                AM
              </span>
              <span>{profile.name}</span>
            </button>
            <p className="text-xs text-slate-400">
              AI Engineer &amp; Python Developer · Building LLM apps, AI agents &amp; MCP systems
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              <FaGithub size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <button
            onClick={() => scrollTo('home')}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors duration-200 hover:text-white"
          >
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}

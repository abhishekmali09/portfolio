import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const onLightSection = ['about', 'experience', 'education'].includes(active);
  const useLightNav = scrolled && onLightSection;

  let navClass = 'bg-transparent';
  if (useLightNav) {
    navClass = 'glass-nav-light';
  } else if (scrolled) {
    navClass = 'glass-nav-dark';
  }

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navClass}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <button
            onClick={() => handleClick('home')}
            className="flex items-center gap-2 font-display text-base font-bold tracking-tight transition-transform duration-150 active:scale-[0.97]"
            aria-label="Go to top"
          >
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                useLightNav
                  ? 'bg-ink-900 text-white'
                  : 'border border-indigo-400/30 bg-indigo-500/15 text-indigo-200'
              }`}
            >
              AM
            </span>
            <span className={`hidden sm:inline ${useLightNav ? 'text-ink-900' : 'text-white'}`}>
              Abhishek Mali
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleClick(link.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? useLightNav
                        ? 'text-ink-900'
                        : 'text-white'
                      : useLightNav
                        ? 'text-ink-600 hover:text-ink-900'
                        : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActive"
                      className={`absolute inset-0 -z-10 rounded-lg ${
                        useLightNav
                          ? 'bg-slate-200/70'
                          : 'bg-white/10 ring-1 ring-white/10'
                      }`}
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleClick('contact')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                useLightNav
                  ? 'bg-ink-900 text-white hover:bg-indigo-700'
                  : 'bg-white text-obsidian-950 hover:bg-indigo-50'
              }`}
            >
              Let&apos;s Talk
            </button>
          </div>

          <button
            className={`md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              useLightNav ? 'text-ink-900 hover:bg-slate-200/60' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={`md:hidden border-t ${
              useLightNav
                ? 'glass-nav-light border-slate-200'
                : 'glass-nav-dark border-white/10'
            }`}
          >
            <div className="px-5 py-3 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleClick(link.id)}
                    className={`min-h-[44px] text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? useLightNav
                          ? 'text-ink-900 bg-slate-200/70'
                          : 'text-white bg-white/10'
                        : useLightNav
                          ? 'text-ink-600 hover:text-ink-900 hover:bg-slate-100'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

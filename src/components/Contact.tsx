import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, Linkedin, Send, CheckCircle2, Copy, Check, ArrowUpRight,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { FaGithub } from 'react-icons/fa6';
import { profile } from '../data';
import SectionHeading from './SectionHeading';

const EASE = [0.23, 1, 0.32, 1] as const;

type ContactFormElement = HTMLFormElement & {
  user_username: HTMLInputElement;
  user_email: HTMLInputElement;
  user_message: HTMLTextAreaElement;
};

export default function Contact() {
  const formRef = useRef<ContactFormElement | null>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = formRef.current;

    if (!form) {
      setError(true);
      setSent(false);
      return;
    }

    const name = form.user_username.value.trim();
    const email = form.user_email.value.trim();
    const message = form.user_message.value.trim();

    if (!name || !email || !message) {
      setError(true);
      setSent(false);
      return;
    }

    setLoading(true);
    setError(false);

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_PUBLIC_KEY },
      )
      .then(
        () => {
          setSent(true);
          setError(false);
          form.reset();
          setTimeout(() => setSent(false), 3500);
        },
        (err) => {
          console.error('EmailJS Error:', err);
          setError(true);
          setSent(false);
        },
      )
      .finally(() => {
        setLoading(false);
      });
  };

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      canCopy: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: profile.phone,
      href: profile.phoneHref,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: profile.linkedinHandle,
      href: profile.linkedin,
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: profile.githubHandle,
      href: profile.github,
    },
  ];

  let buttonContent: ReactNode;
  if (loading) {
    buttonContent = 'Sending...';
  } else if (sent) {
    buttonContent = (
      <>
        <CheckCircle2 size={16} /> Message Sent!
      </>
    );
  } else {
    buttonContent = (
      <>
        Send Message <Send size={15} />
      </>
    );
  }

  return (
    <section id="contact" className="section-dark-alt py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-45" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          variant="dark"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build <span className="text-gradient-accent">something smart</span>
            </>
          }
          subtitle="Interested in AI engineering, Python backends, MCP integrations, or full-stack roles? Reach out and I'll reply soon."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, ease: EASE }}
            className="space-y-3.5 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="card-dark group flex items-center gap-4 p-4 sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                    <Icon size={19} />
                  </div>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-white transition-colors group-hover:text-indigo-200">
                      {item.value}
                    </p>
                  </a>
                  {item.canCopy ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
                      aria-label="Copy email address"
                      title={copied ? 'Copied!' : 'Copy email'}
                    >
                      {copied ? (
                        <Check size={15} className="text-emerald-400" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 transition-colors hover:border-indigo-400/40 hover:text-white"
                      aria-label={`Open ${item.label}`}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            className="card-dark p-7 sm:p-8 lg:col-span-7"
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="user_username"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    required
                    name="user_username"
                    id="user_username"
                    className="input-dark"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="user_email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    name="user_email"
                    id="user_email"
                    className="input-dark"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="user_message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  name="user_message"
                  id="user_message"
                  className="input-dark resize-none"
                  placeholder="Tell me about the role, project, or idea..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full ${
                  sent
                    ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition-colors'
                    : 'btn-primary-dark'
                } disabled:opacity-60`}
              >
                {buttonContent}
              </button>

              {error && (
                <p className="text-sm text-rose-400">
                  Something went wrong — please verify your details or email me directly at {profile.email}.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

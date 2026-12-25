import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';
import { GithubIcon, LinkedInIcon } from './SocialIcons.jsx';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#04060A]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        {/* Identity */}
        <div className="text-center md:text-left">
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            AI/ML Engineer | Generative AI Developer
          </p>
        </div>

        {/* Links + Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          {PROFILE.linkedin && (
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-blue-200"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:border-violet-400/40 hover:text-violet-200"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/[0.05] px-4 pt-6 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] text-slate-500">
          © {PROFILE.copyrightYear} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

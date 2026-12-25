import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual.jsx';
import { GithubIcon } from './SocialIcons.jsx';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/78 backdrop-blur-md"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0A0F1A]/95 shadow-[0_32px_90px_-12px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.16] bg-[#05070B]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-y-auto">
              {/* Visual Header */}
              <ProjectVisual visualId={project.visualId} />

              {/* Details Body */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-slate-300">
                    Project {project.index}
                  </span>
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-cyan-200">
                    {project.category}
                  </span>
                  {project.highlightMetric && (
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-200">
                      {project.highlightMetric}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300/90 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[0.98rem]">
                  {project.fullDescription}
                </p>

                {/* Key Features */}
                <div className="mt-7">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-slate-200 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300" />
                    Key Technical Contributions &amp; Features
                  </h4>
                  <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs leading-relaxed text-slate-200 sm:text-[13px]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Stack */}
                <div className="mt-7">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-slate-200 uppercase">
                    <Layers className="h-3.5 w-3.5 text-violet-300" />
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.09] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-10px_rgba(34,211,238,0.5)] transition-opacity hover:opacity-95"
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10"
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>View Source on GitHub</span>
                      </a>
                    )}
                    {!project.githubUrl && !project.liveUrl && (
                      <span className="font-mono text-xs text-slate-400">
                        Repository link not listed.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full px-4 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    Close (Esc)
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

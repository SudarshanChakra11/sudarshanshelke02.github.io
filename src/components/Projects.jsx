import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { PROJECTS } from '../data/portfolio.js';
import { ProjectVisual } from './ProjectVisual.jsx';
import { GithubIcon } from './SocialIcons.jsx';
import { TiltCard } from './TiltCard.jsx';

const ACCENT_STYLES = {
  cyan: {
    badge: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200',
    dot: 'bg-cyan-400',
    glow: 'rgba(34, 211, 238, 0.16)',
  },
  violet: {
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
    dot: 'bg-violet-400',
    glow: 'rgba(139, 92, 246, 0.18)',
  },
  blue: {
    badge: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
    dot: 'bg-blue-400',
    glow: 'rgba(59, 130, 246, 0.17)',
  },
  emerald: {
    badge: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200',
    dot: 'bg-emerald-400',
    glow: 'rgba(52, 211, 153, 0.15)',
  },
};

export function Projects({ onSelectProject }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
            <span className="h-px w-6 bg-cyan-400/60" />
            Featured Work
          </span>
          <h2
            id="projects-heading"
            className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
          >
            Engineered <span className="text-gradient-ai">AI Systems.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Selected projects spanning multi-agent orchestration, from-scratch transformers with
            RAG, full-stack AI applications, and supervised machine learning.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, idx) => {
            const accent = ACCENT_STYLES[project.accent];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard
                  maxTilt={3.5}
                  glowColor={accent.glow}
                  className="group glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  {/* Dedicated Card Top Bar (no overlap over diagram) */}
                  <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#060912]/90 px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200">
                        {project.index}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">
                      {project.liveUrl ? 'LIVE' : project.githubUrl ? 'REPO' : 'ML'}
                    </span>
                  </div>

                  {/* Custom Interactive Visual Thumbnail */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="relative block w-full overflow-hidden text-left focus:outline-none"
                  >
                    <ProjectVisual visualId={project.visualId} compact />
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-100 sm:text-[1.35rem]">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>
                      </div>
                      {project.highlightMetric && (
                        <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-200">
                          {project.highlightMetric}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                      {project.shortDescription}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 7 && (
                        <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-slate-400">
                          +{project.techStack.length - 7}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-100 transition-all hover:border-cyan-400/60 hover:bg-cyan-400/20"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Details</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.92] px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-cyan-200"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:border-white/[0.28] hover:bg-white/[0.08] hover:text-white"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';
import { MagneticButton } from './MagneticButton.jsx';
import { NeuralCoreVisual } from './NeuralCoreVisual.jsx';
import { GithubIcon, LinkedInIcon } from './SocialIcons.jsx';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Hero({ onDownloadResume }) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          {/* Availability Indicator */}
          <motion.div
            {...fadeUp(0.05)}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wide text-emerald-200">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            {...fadeUp(0.12)}
            className="mb-3 inline-flex items-center gap-2 font-mono text-sm text-cyan-300/95 sm:text-base"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.greeting}</span>
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            {...fadeUp(0.18)}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.07]"
          >
            <span className="block">{PROFILE.headlineLine1}</span>
            <span className="text-gradient-ai mt-1 block">{PROFILE.headlineLine2}</span>
          </motion.h1>

          {/* Roles */}
          <motion.p
            {...fadeUp(0.26)}
            className="mt-5 font-mono text-xs font-medium tracking-wide text-slate-300 sm:text-sm"
          >
            {PROFILE.roles}
          </motion.p>

          {/* Intro */}
          <motion.p
            {...fadeUp(0.32)}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-[1.06rem]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={scrollToProjects}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_36px_-10px_rgba(34,211,238,0.55)] transition-all duration-300 hover:shadow-[0_16px_44px_-8px_rgba(59,130,246,0.65)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={onDownloadResume}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-100"
              >
                <Download className="h-4 w-4 text-cyan-300 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div {...fadeUp(0.48)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/35 hover:bg-white/[0.06] hover:text-white"
            >
              <GithubIcon className="h-4 w-4 text-slate-300 transition-colors group-hover:text-cyan-300" />
              <span>GitHub</span>
            </a>

            {PROFILE.linkedin && (
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:border-blue-400/35 hover:bg-white/[0.06] hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-300 transition-colors group-hover:text-blue-300" />
                <span>LinkedIn</span>
              </a>
            )}

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to Sudarshan Shelke"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:border-violet-400/35 hover:bg-white/[0.06] hover:text-white"
            >
              <Mail className="h-4 w-4 text-slate-300 transition-colors group-hover:text-violet-300" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column – Interactive Neural Core */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <NeuralCoreVisual />
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-300 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}

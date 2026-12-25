import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio.js';
import { TiltCard } from './TiltCard.jsx';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="relative py-20 sm:py-28">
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
            Academic Foundation
          </span>
          <h2
            id="education-heading"
            className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
          >
            Education <span className="text-gradient-ai">Credential.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <TiltCard
            maxTilt={2.5}
            glowColor="rgba(59, 130, 246, 0.16)"
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-10"
          >
            {/* Accent top border */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-80"
            />

            {/* Subtle watermark ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-cyan-400/10 bg-gradient-to-br from-blue-500/10 to-violet-500/10 blur-2xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] font-medium text-blue-200">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>{EDUCATION.degree}</span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {EDUCATION.field}
                </h3>

                <div className="mt-5 space-y-2.5 text-sm text-slate-300 sm:text-base">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <span>{EDUCATION.institution}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                    <span className="text-slate-400">{EDUCATION.university}</span>
                  </div>
                </div>
              </div>

              {/* Right Credential Stats */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-4">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 text-center backdrop-blur-sm">
                  <div className="mb-1.5 flex items-center justify-center gap-1.5 font-mono text-[10.5px] tracking-widest text-slate-400 uppercase">
                    <Calendar className="h-3 w-3 text-cyan-300" />
                    <span>Graduation</span>
                  </div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {EDUCATION.graduation}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 text-center backdrop-blur-sm">
                  <p className="mb-1.5 font-mono text-[10.5px] tracking-widest text-slate-400 uppercase">
                    CGPA
                  </p>
                  <p className="text-gradient-ai font-display text-2xl font-bold sm:text-3xl">
                    {EDUCATION.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, Clock, Cloud } from 'lucide-react';
import { CERTIFICATIONS, PUBLICATIONS } from '../data/portfolio.js';
import { TiltCard } from './TiltCard.jsx';

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative py-20 sm:py-28"
    >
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
            Credentials &amp; Research
          </span>
          <h2
            id="credentials-heading"
            className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
          >
            Certifications &amp; <span className="text-gradient-accent">Publications.</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <div className="lg:col-span-5">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-slate-300 uppercase">
              <Award className="h-4 w-4 text-cyan-300" />
              <span>Certifications</span>
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard
                    maxTilt={4}
                    glowColor="rgba(34, 211, 238, 0.14)"
                    className="glass-panel glass-panel-hover rounded-2xl p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Cloud className="h-5 w-5" />
                    </div>

                    <p className="mt-4 font-mono text-[11px] tracking-wider text-cyan-300/90 uppercase">
                      {cert.issuer}
                    </p>
                    <h4 className="font-display mt-1.5 text-lg font-semibold leading-snug text-white">
                      {cert.title}
                    </h4>

                    <div className="mt-5 flex flex-wrap gap-3 border-t border-white/[0.07] pt-4 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                        Completed: {cert.completed}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-violet-300" />
                        Duration: {cert.duration}
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div className="lg:col-span-7">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-slate-300 uppercase">
              <BookOpen className="h-4 w-4 text-violet-300" />
              <span>Publications</span>
            </h3>

            <div className="space-y-4">
              {PUBLICATIONS.map((pub, idx) => (
                <motion.div
                  key={pub.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                >
                  <TiltCard
                    maxTilt={3.5}
                    glowColor="rgba(139, 92, 246, 0.16)"
                    className="glass-panel glass-panel-hover rounded-2xl p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-0.5 font-mono text-[10.5px] font-medium text-violet-200">
                        Published at {pub.venue}
                      </span>
                      <span className="font-mono text-[10.5px] text-slate-400">{pub.type}</span>
                    </div>

                    <h4 className="font-display mt-3.5 text-base font-semibold leading-relaxed text-white sm:text-lg">
                      {pub.title}
                    </h4>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

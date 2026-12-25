import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio.js';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !railFillRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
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
            Experience
          </span>
          <h2
            id="experience-heading"
            className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
          >
            Professional <span className="text-gradient-accent">Journey.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-12 pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/[0.1] sm:left-4"
          />
          {/* GSAP scroll-scrubbed glowing fill */}
          <div
            ref={railFillRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.65)] sm:left-4"
          />

          <div className="space-y-10">
            {EXPERIENCE.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline node marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 -left-[1.68rem] flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/60 bg-[#05070B] sm:-left-[2.58rem]"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22D3EE]" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[10.5px] font-medium text-cyan-200">
                        <Briefcase className="h-3 w-3" />
                        <span>{item.type}</span>
                      </div>
                      <h3 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300 sm:text-base">
                        {item.company}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {item.responsibilities.map((resp) => (
                      <div
                        key={resp}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

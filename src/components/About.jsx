import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Layers, Network, Workflow } from 'lucide-react';
import { ABOUT } from '../data/portfolio.js';
import { TiltCard } from './TiltCard.jsx';

const HIGHLIGHT_ICONS = {
  projects: Layers,
  agents: Network,
  rag: Workflow,
  ml: Cpu,
};

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(id);
    }

    let start = 0;
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(eased * target);
      if (next !== start) {
        start = next;
        setCount(next);
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
              <span className="h-px w-6 bg-cyan-400/60" />
              About Me
            </span>

            <h2
              id="about-heading"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              {ABOUT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300/90 sm:text-[1.03rem]">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Guiding philosophy strip */}
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-sm">
              <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300/80 uppercase">
                Engineering Philosophy
              </p>
              <p className="font-display mt-2 text-base font-medium text-slate-100 sm:text-lg">
                “Minimal in complexity. Powerful in technology. Exceptional in experience.”
              </p>
            </div>
          </motion.div>

          {/* Highlight / Statistics Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id] ?? Cpu;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard
                    maxTilt={5}
                    glowColor={
                      idx % 2 === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(139, 92, 246, 0.15)'
                    }
                    className="glass-panel glass-panel-hover h-full rounded-2xl p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="font-display mt-5 text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
                      {'numericTarget' in item ? (
                        <AnimatedCounter target={item.numericTarget} suffix={item.suffix} />
                      ) : (
                        <span className="text-gradient-ai">{item.value}</span>
                      )}
                    </div>

                    <h3 className="mt-1 text-sm font-semibold text-slate-100">{item.label}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Atom,
  BarChart3,
  Bolt,
  Boxes,
  Brain,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Gauge,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  Globe,
  Grid3X3,
  HardDrive,
  Layers,
  LayoutDashboard,
  Link2,
  Network,
  Palette,
  Radar,
  Rocket,
  Search,
  Server,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Target,
  Terminal,
  Trees,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolio.js';
import { GithubIcon } from './SocialIcons.jsx';

const ICON_MAP = {
  python: Terminal,
  code: Code2,
  database: Database,
  brain: Brain,
  link: Link2,
  workflow: Workflow,
  'git-branch': GitBranch,
  zap: Zap,
  network: Network,
  terminal: Terminal,
  layers: Layers,
  search: Search,
  cpu: Cpu,
  sparkles: Sparkles,
  radar: Radar,
  compass: Compass,
  gauge: Gauge,
  flame: Flame,
  sliders: SlidersHorizontal,
  table: Table2,
  grid: Grid3X3,
  trending: TrendingUp,
  trees: Trees,
  activity: Activity,
  'git-fork': GitFork,
  target: Target,
  rocket: Rocket,
  server: Server,
  boxes: Boxes,
  atom: Atom,
  bolt: Bolt,
  layout: LayoutDashboard,
  'file-code': FileCode2,
  palette: Palette,
  'hard-drive': HardDrive,
  'git-commit': GitCommitHorizontal,
  globe: Globe,
  'bar-chart': BarChart3,
  cloud: Cloud,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const activeCategoryMeta = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === selectedCategory) ?? SKILL_CATEGORIES[0],
    [selectedCategory]
  );

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
              <span className="h-px w-6 bg-cyan-400/60" />
              Technical Arsenal
            </span>
            <h2
              id="skills-heading"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              Skills &amp; <span className="text-gradient-accent">Capabilities.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {activeCategoryMeta.description}
            </p>
          </div>

          <div className="font-mono text-xs text-slate-400">
            Showing <span className="font-semibold text-cyan-300">{filteredSkills.length}</span>{' '}
            {filteredSkills.length === 1 ? 'technology' : 'technologies'}
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            const count =
              category.id === 'all'
                ? SKILLS.length
                : SKILLS.filter((s) => s.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-cyan-400/40 text-white'
                    : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/[0.16] hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20"
                  />
                )}
                <span>{category.shortLabel}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-cyan-200' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = ICON_MAP[skill.iconKey] ?? Cpu;
              const categoryObj = SKILL_CATEGORIES.find((c) => c.id === skill.category);

              return (
                <motion.div
                  layout
                  key={`${skill.category}-${skill.name}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className="group glass-panel relative overflow-hidden rounded-xl p-4 transition-colors duration-250 hover:border-cyan-400/35"
                >
                  {/* Subtle hover top accent */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r ${
                      categoryObj?.accent ?? 'from-cyan-400 to-violet-500'
                    } opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-cyan-300 transition-colors group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10">
                      {skill.iconKey === 'github' ? (
                        <GithubIcon className="h-4 w-4" />
                      ) : (
                        <IconComponent className="h-4 w-4" />
                      )}
                    </span>
                    {skill.tag && (
                      <span className="rounded-md border border-white/[0.06] bg-white/[0.025] px-1.5 py-0.5 font-mono text-[9.5px] text-slate-400">
                        {skill.tag}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm font-medium leading-snug text-slate-100 transition-colors group-hover:text-white">
                    {skill.name}
                  </p>
                  <p className="mt-1 truncate font-mono text-[10px] text-slate-500">
                    {categoryObj?.shortLabel}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

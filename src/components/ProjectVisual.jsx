import { motion } from 'framer-motion';

export function ProjectVisual({ visualId, compact = false }) {
  const heightClass = compact ? 'h-48 sm:h-52' : 'h-56 sm:h-64';

  if (visualId === 'thesismind') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#070B14]`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 25% 30%, rgba(34,211,238,0.18), transparent 55%), radial-gradient(circle at 80% 70%, rgba(59,130,246,0.18), transparent 55%)',
          }}
        />
        <div className="bg-neural-grid absolute inset-0 opacity-40" />

        <svg
          viewBox="0 0 420 212"
          className="relative h-full w-full px-4 py-3"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="tmLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.75" />
            </linearGradient>
          </defs>

          {/* Header tag */}
          <text
            x={compact ? 210 : 16}
            y="18"
            textAnchor={compact ? 'middle' : 'start'}
            className="fill-cyan-300/85 font-mono text-[8.5px] tracking-[0.2em] uppercase"
          >
            LangGraph Orchestration · SSE Stream
          </text>

          {/* Connecting edges */}
          <path d="M 88 86 L 146 54" stroke="url(#tmLine)" strokeWidth="1.4" strokeOpacity="0.72" fill="none" />
          <path d="M 88 86 L 146 118" stroke="url(#tmLine)" strokeWidth="1.4" strokeOpacity="0.72" fill="none" />
          <path d="M 218 54 L 266 86" stroke="url(#tmLine)" strokeWidth="1.4" strokeOpacity="0.72" fill="none" />
          <path d="M 218 118 L 266 86" stroke="url(#tmLine)" strokeWidth="1.4" strokeOpacity="0.72" fill="none" />
          <path d="M 332 86 L 366 86" stroke="url(#tmLine)" strokeWidth="1.6" strokeOpacity="0.85" fill="none" />
          <path d="M 299 108 L 299 150 L 210 150 L 210 138" stroke="#8B5CF6" strokeWidth="1.1" strokeDasharray="3 4" strokeOpacity="0.6" fill="none" />

          {/* Animated flow packet */}
          <motion.circle
            r="2.8"
            fill="#67E8F9"
            animate={{
              cx: [88, 146, 218, 266, 332, 366],
              cy: [86, 54, 54, 86, 86, 86],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="2.5"
            fill="#A78BFA"
            animate={{
              cx: [88, 146, 218, 266, 332, 366],
              cy: [86, 118, 118, 86, 86, 86],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{ duration: 3.8, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Nodes */}
          {[
            { x: 16, y: 66, w: 72, h: 40, title: 'Query', sub: 'Router', stroke: '#22D3EE' },
            { x: 146, y: 34, w: 72, h: 40, title: 'Tavily', sub: 'Web Search', stroke: '#38BDF8' },
            { x: 146, y: 98, w: 72, h: 40, title: 'Scraper', sub: 'BS4 Async', stroke: '#60A5FA' },
            { x: 266, y: 66, w: 66, h: 40, title: 'Groq', sub: 'Synthesis', stroke: '#818CF8' },
            { x: 366, y: 66, w: 42, h: 40, title: 'PDF', sub: 'Export', stroke: '#A78BFA' },
          ].map((node) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill="rgba(12, 19, 34, 0.92)"
                stroke={node.stroke}
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 18}
                textAnchor="middle"
                className="fill-white font-display text-[10px] font-semibold"
              >
                {node.title}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + 30}
                textAnchor="middle"
                className="fill-slate-400 font-mono text-[8px]"
              >
                {node.sub}
              </text>
            </g>
          ))}

          {/* Bottom live evaluation bar */}
          <rect
            x="16"
            y="168"
            width="392"
            height="30"
            rx="8"
            fill="rgba(15, 23, 42, 0.78)"
            stroke="rgba(255,255,255,0.08)"
          />
          <circle cx="30" cy="183" r="3" fill="#34D399" />
          <text x="40" y="186" className="fill-slate-200 font-mono text-[8.5px]">
            Evidence-based claim verification
          </text>
          <text x="394" y="186" textAnchor="end" className="fill-cyan-300 font-mono text-[8.5px]">
            MULTI-AGENT
          </text>
        </svg>
      </div>
    );
  }

  if (visualId === 'minigpt') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#080914]`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 22% 72%, rgba(139,92,246,0.22), transparent 55%), radial-gradient(circle at 80% 25%, rgba(34,211,238,0.16), transparent 55%)',
          }}
        />
        <div className="bg-neural-grid absolute inset-0 opacity-40" />

        <svg viewBox="0 0 420 218" className="relative h-full w-full px-4 py-3" aria-hidden="true">
          <text
            x={compact ? 210 : 16}
            y="18"
            textAnchor={compact ? 'middle' : 'start'}
            className="fill-violet-300/85 font-mono text-[8.5px] tracking-[0.2em] uppercase"
          >
            Decoder-Only Transformer + FAISS RAG
          </text>

          {/* Left: Causal Self-Attention Heatmap */}
          <rect
            x="16"
            y="34"
            width="156"
            height="168"
            rx="10"
            fill="rgba(12, 16, 30, 0.88)"
            stroke="rgba(139,92,246,0.35)"
          />
          <text x="28" y="54" className="fill-slate-300 font-mono text-[8.5px]">
            Causal Self-Attention
          </text>
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((__, c) => {
              const masked = c > r;
              const intensity = masked ? 0.04 : 0.22 + ((r * 3 + c * 5) % 7) * 0.11;
              return (
                <motion.rect
                  key={`${r}-${c}`}
                  x={28 + c * 22}
                  y={66 + r * 21}
                  width="18"
                  height="16"
                  rx="3"
                  fill={masked ? '#1E293B' : '#8B5CF6'}
                  fillOpacity={intensity}
                  animate={
                    !masked && (r === c || (r === 5 && c === 3))
                      ? { fillOpacity: [intensity, Math.min(intensity + 0.35, 1), intensity] }
                      : undefined
                  }
                  transition={{ duration: 2.8, delay: r * 0.18, repeat: Infinity }}
                />
              );
            })
          )}

          {/* Right: Transformer Stack + Vector Retrieval (clean 2-line cards) */}
          <g>
            {[
              { y: 34, label: 'Context-Aware QA', sub: 'RAGAS Evaluation', border: '#22D3EE' },
              { y: 78, label: 'Transformer Blocks', sub: 'PyTorch · MHA + FFN', border: '#8B5CF6' },
              { y: 122, label: 'FAISS Vector Index', sub: 'Semantic Retrieval', border: '#3B82F6' },
              { y: 166, label: 'Chunks & Embeddings', sub: 'Sentence Transformers', border: '#2DD4BF' },
            ].map((block, i) => (
              <g key={block.label}>
                <rect
                  x="206"
                  y={block.y}
                  width="198"
                  height="36"
                  rx="8"
                  fill="rgba(12, 19, 34, 0.92)"
                  stroke={block.border}
                  strokeOpacity="0.48"
                />
                <circle cx="220" cy={block.y + 18} r="2.8" fill={block.border} />
                <text x="230" y={block.y + 15.5} className="fill-slate-100 font-display text-[10px] font-semibold">
                  {block.label}
                </text>
                <text x="230" y={block.y + 27.5} className="fill-slate-400 font-mono text-[8px]">
                  {block.sub}
                </text>
                {i < 3 && (
                  <line
                    x1="305"
                    y1={block.y + 36}
                    x2="305"
                    y2={block.y + 44}
                    stroke={block.border}
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                )}
              </g>
            ))}

            {/* Cross bridge */}
            <path d="M 172 114 L 206 96" stroke="#A78BFA" strokeDasharray="3 3" strokeOpacity="0.65" />
            <path d="M 172 138 L 206 140" stroke="#22D3EE" strokeDasharray="3 3" strokeOpacity="0.65" />
          </g>
        </svg>
      </div>
    );
  }

  if (visualId === 'careerkraft') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#070C16]`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(59,130,246,0.22), transparent 55%), radial-gradient(circle at 18% 78%, rgba(34,211,238,0.16), transparent 55%)',
          }}
        />
        <div className="bg-neural-grid absolute inset-0 opacity-40" />

        <svg viewBox="0 0 420 212" className="relative h-full w-full px-4 py-3" aria-hidden="true">
          <text
            x={compact ? 210 : 16}
            y="18"
            textAnchor={compact ? 'middle' : 'start'}
            className="fill-blue-300/85 font-mono text-[8.5px] tracking-[0.2em] uppercase"
          >
            Adaptive Career Roadmap · OAuth 2.0
          </text>

          {/* Roadmap curved path */}
          <path
            d="M 42 152 C 92 152, 108 92, 160 92 C 212 92, 224 134, 276 134 C 322 134, 342 74, 384 74"
            fill="none"
            stroke="rgba(59,130,246,0.28)"
            strokeWidth="3"
          />
          <motion.path
            d="M 42 152 C 92 152, 108 92, 160 92 C 212 92, 224 134, 276 134 C 322 134, 342 74, 384 74"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: [0.3, 1, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Milestone nodes */}
          {[
            { cx: 42, cy: 152, label: 'Profile', sub: 'Goals', color: '#22D3EE' },
            { cx: 160, cy: 92, label: 'Roadmap', sub: 'Personalised', color: '#3B82F6' },
            { cx: 276, cy: 134, label: 'Tasks', sub: 'Streaks', color: '#60A5FA' },
            { cx: 384, cy: 74, label: 'Career', sub: 'Ready', color: '#A78BFA' },
          ].map((m) => (
            <g key={m.label}>
              <circle cx={m.cx} cy={m.cy} r="10" fill="#0B1120" stroke={m.color} strokeWidth="2" />
              <circle cx={m.cx} cy={m.cy} r="3.5" fill={m.color} />
              <text x={m.cx} y={m.cy + 24} textAnchor="middle" className="fill-slate-100 font-display text-[9.5px] font-medium">
                {m.label}
              </text>
              <text x={m.cx} y={m.cy + 35} textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">
                {m.sub}
              </text>
            </g>
          ))}

          {/* Floating AI Companion card */}
          <rect
            x="220"
            y="38"
            width="132"
            height="42"
            rx="9"
            fill="rgba(12, 19, 34, 0.9)"
            stroke="rgba(56,189,248,0.35)"
          />
          <circle cx="234" cy="59" r="5" fill="#22D3EE" fillOpacity="0.2" stroke="#22D3EE" strokeWidth="1" />
          <rect x="245" y="51" width="76" height="5" rx="2.5" fill="rgba(148,163,184,0.45)" />
          <rect x="245" y="61" width="52" height="5" rx="2.5" fill="rgba(56,189,248,0.55)" />

          {/* Bottom status pill */}
          <rect
            x="16"
            y="182"
            width="388"
            height="24"
            rx="7"
            fill="rgba(15, 23, 42, 0.72)"
            stroke="rgba(255,255,255,0.08)"
          />
          <text x="28" y="197.5" className="fill-slate-300 font-mono text-[8px]">
            React.js · Node.js · Express.js · MongoDB · Passport.js
          </text>
          <text x="392" y="197.5" textAnchor="end" className="fill-blue-300 font-mono text-[8px]">
            AI CHATBOT
          </text>
        </svg>
      </div>
    );
  }

  // telecom
  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#060E14]`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 80% 30%, rgba(52,211,153,0.18), transparent 55%), radial-gradient(circle at 20% 75%, rgba(34,211,238,0.15), transparent 55%)',
        }}
      />
      <div className="bg-neural-grid absolute inset-0 opacity-40" />

      <svg viewBox="0 0 420 212" className="relative h-full w-full px-4 py-3" aria-hidden="true">
        <text
          x={compact ? 210 : 16}
          y="18"
          textAnchor={compact ? 'middle' : 'start'}
          className="fill-emerald-300/85 font-mono text-[8.5px] tracking-[0.2em] uppercase"
        >
          Churn Classification · Exploratory Analytics
        </text>

        {/* Reported metric badge */}
        <rect
          x="292"
          y="38"
          width="112"
          height="58"
          rx="10"
          fill="rgba(12, 22, 30, 0.9)"
          stroke="rgba(52,211,153,0.45)"
        />
        <text x="348" y="64" textAnchor="middle" className="fill-emerald-300 font-display text-[22px] font-bold">
          88%
        </text>
        <text x="348" y="81" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px] tracking-wider uppercase">
          Reported Accuracy
        </text>

        {/* Decorative analytical bars (representing the 4 classifiers qualitatively) */}
        <rect
          x="16"
          y="38"
          width="258"
          height="136"
          rx="10"
          fill="rgba(12, 19, 32, 0.85)"
          stroke="rgba(255,255,255,0.08)"
        />
        <text x="28" y="57" className="fill-slate-300 font-mono text-[8.5px]">
          Supervised Classifiers Evaluated
        </text>

        {[
          { label: 'Random Forest', y: 74, w: 120, color: '#34D399' },
          { label: 'Decision Tree', y: 98, w: 100, color: '#22D3EE' },
          { label: 'Logistic Regression', y: 122, w: 94, color: '#3B82F6' },
          { label: 'KNN', y: 146, w: 86, color: '#818CF8' },
        ].map((item, idx) => (
          <g key={item.label}>
            <text x="28" y={item.y + 10} className="fill-slate-400 font-mono text-[8px]">
              {item.label}
            </text>
            <rect x="130" y={item.y + 2} width="128" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
            <motion.rect
              x="130"
              y={item.y + 2}
              height="10"
              rx="5"
              fill={item.color}
              fillOpacity="0.72"
              initial={{ width: 20 }}
              whileInView={{ width: item.w }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
            />
          </g>
        ))}

        {/* Small disclaimer inside visual */}
        <text x="28" y="196" className="fill-slate-400 font-mono text-[7.8px]">
          Python · Pandas · NumPy · SQL · Scikit-learn · Matplotlib · Seaborn
        </text>
        <text x="348" y="122" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">
          Note: Bars are
        </text>
        <text x="348" y="133" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">
          schematic only
        </text>
      </svg>
    </div>
  );
}

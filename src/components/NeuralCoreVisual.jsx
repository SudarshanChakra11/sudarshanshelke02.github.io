import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ORBIT_NODES = [
  { label: 'LLMs', angle: -52, radius: 148, color: '#22D3EE', delay: 0 },
  { label: 'LangGraph', angle: 8, radius: 162, color: '#60A5FA', delay: 0.4 },
  { label: 'RAG', angle: 64, radius: 146, color: '#A78BFA', delay: 0.8 },
  { label: 'PyTorch', angle: 128, radius: 152, color: '#38BDF8', delay: 1.2 },
  { label: 'FastAPI', angle: 184, radius: 158, color: '#818CF8', delay: 1.6 },
  { label: 'FAISS', angle: 242, radius: 144, color: '#2DD4BF', delay: 2.0 },
];

const SYNAPSE_NODES = [
  { cx: 120, cy: 132, r: 3.5, fill: '#22D3EE' },
  { cx: 300, cy: 118, r: 3, fill: '#8B5CF6' },
  { cx: 325, cy: 255, r: 3.5, fill: '#3B82F6' },
  { cx: 108, cy: 288, r: 3, fill: '#22D3EE' },
  { cx: 210, cy: 74, r: 2.8, fill: '#A78BFA' },
  { cx: 210, cy: 344, r: 2.8, fill: '#38BDF8' },
];

const FLOAT_TOKENS = [
  { text: 'attn(Q,K,V)', x: '6%', y: '14%', delay: 0 },
  { text: '∇ loss', x: '76%', y: '12%', delay: 1.1 },
  { text: 'vec[d]', x: '78%', y: '80%', delay: 0.6 },
  { text: 'SSE →', x: '4%', y: '78%', delay: 1.7 },
];

export function NeuralCoreVisual() {
  const containerRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const layerDeepX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const layerDeepY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const layerMidX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const layerMidY = useTransform(smoothY, [-1, 1], [-22, 22]);
  const rotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center select-none lg:max-w-[490px]"
    >
      {/* Back ambient halo */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full opacity-45 blur-[70px]"
        style={{
          background:
            'radial-gradient(circle at 38% 35%, rgba(34,211,238,0.42), transparent 55%), radial-gradient(circle at 68% 68%, rgba(139,92,246,0.38), transparent 58%)',
        }}
      />

      {/* Outer glass frame ring */}
      <motion.div style={{ x: layerDeepX, y: layerDeepY }} className="relative h-full w-full">
        <svg viewBox="0 0 420 420" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="coreRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#3B82F6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="synapseLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Subtle crosshair axes */}
          <line x1="210" y1="20" x2="210" y2="400" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 7" />
          <line x1="20" y1="210" x2="400" y2="210" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 7" />

          {/* Outer precision ring */}
          <circle
            cx="210"
            cy="210"
            r="176"
            fill="none"
            stroke="rgba(148,163,184,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Slowly rotating arc segments */}
          <motion.g
            style={{ originX: '210px', originY: '210px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="210"
              cy="210"
              r="152"
              fill="none"
              stroke="url(#coreRingGrad)"
              strokeWidth="1.25"
              strokeDasharray="110 155 60 155"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            style={{ originX: '210px', originY: '210px' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="210"
              cy="210"
              r="118"
              fill="none"
              stroke="rgba(34,211,238,0.28)"
              strokeWidth="1"
              strokeDasharray="36 80"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Diagonal orbital ellipses */}
          <ellipse
            cx="210"
            cy="210"
            rx="156"
            ry="66"
            fill="none"
            stroke="rgba(59,130,246,0.22)"
            strokeWidth="1"
            transform="rotate(-24 210 210)"
          />
          <ellipse
            cx="210"
            cy="210"
            rx="156"
            ry="66"
            fill="none"
            stroke="rgba(139,92,246,0.22)"
            strokeWidth="1"
            transform="rotate(28 210 210)"
          />

          {/* Synaptic connections to center */}
          {SYNAPSE_NODES.map((n, i) => (
            <g key={i}>
              <line
                x1="210"
                y1="210"
                x2={n.cx}
                y2={n.cy}
                stroke="url(#synapseLine)"
                strokeWidth="1"
                strokeOpacity="0.55"
              />
              <motion.circle
                cx={n.cx}
                cy={n.cy}
                r={n.r}
                fill={n.fill}
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.25, 0.9] }}
                transition={{ duration: 2.8 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </g>
          ))}

          {/* Animated data packets flowing along connections */}
          {SYNAPSE_NODES.slice(0, 4).map((n, i) => (
            <motion.circle
              key={`packet-${i}`}
              r="2.2"
              fill="#E0F2FE"
              animate={{
                cx: [n.cx, 210, n.cx],
                cy: [n.cy, 210, n.cy],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3.4 + i * 0.55,
                delay: i * 0.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Central neural glow sphere */}
          <circle cx="210" cy="210" r="88" fill="url(#coreGlow)" />

          {/* Hexagonal core lattice */}
          <motion.polygon
            points="210,148 264,179 264,241 210,272 156,241 156,179"
            fill="rgba(11,16,28,0.72)"
            stroke="url(#coreRingGrad)"
            strokeWidth="1.4"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '210px', originY: '210px' }}
          />
          <polygon
            points="210,168 246,189 246,231 210,252 174,231 174,189"
            fill="rgba(16,24,42,0.55)"
            stroke="rgba(34,211,238,0.32)"
            strokeWidth="1"
          />

          {/* Inner neural icon edges */}
          <path
            d="M210 182 L233 197 L225 224 L195 224 L187 197 Z"
            fill="rgba(34,211,238,0.08)"
            stroke="rgba(103,232,249,0.55)"
            strokeWidth="1"
          />
          <circle cx="210" cy="210" r="8" fill="#22D3EE" fillOpacity="0.85" />
          <motion.circle
            cx="210"
            cy="210"
            r="16"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1"
            animate={{ r: [14, 28], opacity: [0.65, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          />

          {/* Central core label */}
          <text
            x="210"
            y="299"
            textAnchor="middle"
            className="fill-cyan-200/80 font-mono text-[9.5px] tracking-[0.26em] uppercase"
          >
            Neural Core
          </text>
        </svg>
      </motion.div>

      {/* Orbiting capability badges (parallax mid layer) */}
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {ORBIT_NODES.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const xPercent = 50 + (Math.cos(rad) * node.radius * 100) / 420;
          const yPercent = 50 + (Math.sin(rad) * node.radius * 100) / 420;
          return (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.4 + node.delay * 0.15 },
                scale: { duration: 0.6, delay: 0.4 + node.delay * 0.15 },
                y: { duration: 4.5 + node.delay * 0.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                left: `${xPercent}%`,
                top: `${yPercent}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex items-center gap-1.5 rounded-full border border-white/[0.11] bg-[#0B101C]/88 px-2.5 py-1 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: node.color, boxShadow: `0 0 8px ${node.color}` }}
                />
                <span className="font-mono text-[10.5px] font-medium tracking-wide text-slate-100 sm:text-[11px]">
                  {node.label}
                </span>
              </div>
            </motion.div>
          );
        })}

        {/* Floating symbolic tokens */}
        {FLOAT_TOKENS.map((tok) => (
          <motion.span
            key={tok.text}
            animate={{ opacity: [0.22, 0.52, 0.22], y: [0, -6, 0] }}
            transition={{ duration: 5.5, delay: tok.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: tok.x, top: tok.y }}
            className="absolute hidden font-mono text-[10px] tracking-wider text-cyan-200/50 sm:block"
          >
            {tok.text}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

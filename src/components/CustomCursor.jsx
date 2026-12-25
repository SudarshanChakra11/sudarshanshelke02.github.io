import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) {
      return;
    }

    const enableId = window.requestAnimationFrame(() => setEnabled(true));
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const interactive = target?.closest?.(
        'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
      );
      setHovered(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.cancelAnimationFrame(enableId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
          width: hovered ? 42 : pressed ? 22 : 28,
          height: hovered ? 42 : pressed ? 22 : 28,
          borderColor: hovered ? 'rgba(34, 211, 238, 0.7)' : 'rgba(148, 163, 184, 0.45)',
          backgroundColor: hovered ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
          boxShadow: hovered ? '0 0 20px rgba(34, 211, 238, 0.22)' : 'none',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.65 : hovered ? 1.3 : 1,
        }}
      />
    </>
  );
}

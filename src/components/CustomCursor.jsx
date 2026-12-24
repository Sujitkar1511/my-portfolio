import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.4 });

  const glowX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.8 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .cursor-pointer');
      setHovering(Boolean(target));
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Soft Ambient Spotlight Aura */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        className="fixed h-64 w-64 rounded-full bg-gradient-to-tr from-blue-500/12 via-cyan-400/10 to-purple-500/12 blur-3xl transition-opacity duration-300"
      />

      {/* Trailing Magnetic Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: clicking ? 26 : hovering ? 54 : 36,
          height: clicking ? 26 : hovering ? 54 : 36,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(168, 85, 247, 0.85)' : 'rgba(34, 211, 238, 0.65)',
          backgroundColor: hovering ? 'rgba(34, 211, 238, 0.10)' : 'rgba(34, 211, 238, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed rounded-full border-[1.5px] shadow-[0_0_16px_rgba(34,211,238,0.35)] backdrop-blur-[1px]"
      />

      {/* Crisp Glowing Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicking ? 0.6 : hovering ? 1.35 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="fixed h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 shadow-[0_0_12px_#22d3ee]"
      />
    </div>
  );
}

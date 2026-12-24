import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.35 });

  const glowX = useSpring(mouseX, { stiffness: 140, damping: 30, mass: 0.6 });
  const glowY = useSpring(mouseY, { stiffness: 140, damping: 30, mass: 0.6 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .cursor-pointer');
      setHovering(Boolean(target));
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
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
      {/* Zero-blur GPU radial spotlight aura */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
          willChange: 'transform',
          background:
            'radial-gradient(circle, rgba(34,211,238,0.12) 0%, rgba(59,130,246,0.06) 40%, transparent 70%)',
        }}
        className="fixed h-64 w-64 rounded-full transition-opacity duration-200"
      />

      {/* Trailing Magnetic Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          width: clicking ? 26 : hovering ? 50 : 34,
          height: clicking ? 26 : hovering ? 50 : 34,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(168, 85, 247, 0.85)' : 'rgba(34, 211, 238, 0.65)',
          backgroundColor: hovering ? 'rgba(34, 211, 238, 0.08)' : 'rgba(34, 211, 238, 0)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed rounded-full border-[1.5px]"
      />

      {/* Crisp Glowing Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: clicking ? 0.65 : hovering ? 1.3 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="fixed h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 shadow-[0_0_10px_#22d3ee]"
      />
    </div>
  );
}

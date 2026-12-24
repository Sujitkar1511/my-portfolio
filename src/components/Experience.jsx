import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships &"
          highlight="Training"
          subtitle="Hands-on industry and academic internship experiences in mobile and machine learning."
        />

        <div ref={containerRef} className="relative space-y-8 pl-8 sm:pl-11">
          {/* Base faint track */}
          <div
            className="absolute bottom-2 left-[5px] top-2 w-[2px] rounded-full bg-white/10 sm:left-[7px]"
            aria-hidden="true"
          />

          {/* Scroll-drawn glowing gradient timeline line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute bottom-2 left-[5px] top-2 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.7)] sm:left-[7px]"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -20, y: 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Animated pulsing timeline node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20, delay: idx * 0.08 }}
                className="absolute -left-[34px] top-8 flex h-4 w-4 items-center justify-center sm:-left-[44px]"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-40" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-[#0B1020]" />
              </motion.span>

              <motion.div
                whileHover={{ x: 6, y: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-colors sm:p-8"
              >
                {/* Soft hover shimmer accent */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-cyan-300">
                      <Briefcase className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-cyan-200">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono transition-colors group-hover:border-cyan-400/30">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 transition-colors group-hover:border-purple-400/30">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      {exp.mode}
                    </span>
                  </div>
                </div>

                {/* Staggered bullets */}
                <ul className="relative z-10 mt-5 space-y-2.5">
                  {exp.points.map((pt, bIdx) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.35, delay: 0.1 + bIdx * 0.06 }}
                      className="flex items-start gap-2.5 text-sm text-slate-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Animated skill tags */}
                <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag, tIdx) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.25, delay: 0.18 + tIdx * 0.05 }}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 transition-colors hover:border-cyan-400/50"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

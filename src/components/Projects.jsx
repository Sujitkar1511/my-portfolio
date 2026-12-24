import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Github,
  Sparkles,
  Ticket,
  Wallet,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolioData';

function MiniPreview({ title }) {
  if (title === 'Queueless') {
    return (
      <div className="space-y-2 font-mono text-[11px]">
        <div className="flex items-center justify-between rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-cyan-200">
            <Ticket className="h-3.5 w-3.5 text-cyan-400" /> Token
          </span>
          <span className="font-bold text-white">#A-14</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
            <p className="text-[9px] text-slate-400">Waiting</p>
            <p className="text-sm font-bold text-white">06</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
            <p className="text-[9px] text-slate-400">Wait</p>
            <p className="inline-flex items-center gap-1 text-sm font-bold text-emerald-300">
              <Clock className="h-3 w-3" /> 4m
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (title === 'MindBot') {
    return (
      <div className="space-y-2 text-[10px]">
        <div className="ml-auto w-4/5 rounded-xl rounded-br-sm border border-blue-400/25 bg-blue-500/20 px-2.5 py-1.5 text-right text-slate-100">
          Summarize notes
        </div>
        <div className="flex w-11/12 items-start gap-2 rounded-xl rounded-bl-sm border border-purple-400/25 bg-purple-500/15 px-2.5 py-2 text-slate-200">
          <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <span className="leading-snug">3 RAG chunks retrieved ✓</span>
        </div>
      </div>
    );
  }

  if (title === 'Task Manager') {
    return (
      <div className="space-y-1.5 text-[10px]">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
          <span className="text-slate-400 line-through">PostgreSQL schema</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <CheckCircle2 className="h-3 w-3 text-cyan-400" />
          <span className="text-slate-200">FastAPI CRUD routes</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 font-mono text-[10px]">
      <div className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-emerald-200">
          <Wallet className="h-3.5 w-3.5 text-emerald-400" /> Balance
        </span>
        <span className="font-bold text-white">₹12,450</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <p className="text-[9px] text-slate-400">Expense</p>
          <p className="text-xs font-bold text-rose-300">-₹2,300</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <p className="text-[9px] text-slate-400">Credit</p>
          <p className="text-xs font-bold text-emerald-300">+₹5,000</p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(1); // MindBot centered initially
  const [isHovered, setIsHovered] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const total = projects.length;
  const current = projects[active];

  const shift = (dir) => {
    setActive((prev) => (prev + dir + total) % total);
  };

  // Compute circular offset from active card (-2, -1, 0, 1, 2)
  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Things I've"
            highlight="Built"
            subtitle="Hover over the 3D deck to fan it out — click any card to bring it forward and inspect details."
          />

          <div className="mb-12 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-cyan-400/50 hover:bg-cyan-500/15 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs text-slate-400">
              <span className="text-cyan-400 font-bold">0{active + 1}</span> / 0{total}
            </span>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/25 transition-transform hover:scale-105 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Stacked / Fan Deck Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative mx-auto flex h-[365px] w-full items-center justify-center sm:h-[410px]"
          style={{ perspective: '1400px' }}
        >
          {/* Zero-blur GPU ambient glow behind active card */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(6,182,212,0.14) 45%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {projects.map((project, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isFront = offset === 0;

            // Live responsive fan spread across phone, tablet, and desktop
            const baseSpread = isHovered ? 215 : 120;
            const factor = viewportWidth < 480 ? 0.28 : viewportWidth < 640 ? 0.42 : viewportWidth < 1024 ? 0.7 : 1;
            const spreadRot = viewportWidth < 640 ? 5 : isHovered ? 11 : 7;

            const x = offset * baseSpread * factor;
            const y = abs * (isHovered ? 16 : 12);
            const rotateZ = offset * spreadRot;
            const rotateY = -offset * (viewportWidth < 640 ? 6 : isHovered ? 8 : 14);
            const scale = isFront ? 1.02 : 1 - abs * 0.08;
            const zIndex = 30 - abs * 5;
            const opacity = isFront ? 1 : abs === 1 ? (isHovered ? 0.96 : 0.85) : viewportWidth < 640 ? 0 : isHovered ? 0.88 : 0.6;

            return (
              <motion.div
                key={project.title}
                onClick={() => setActive(idx)}
                animate={{
                  x,
                  y,
                  rotateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                whileHover={{
                  y: y - 16,
                  scale: isFront ? 1.05 : scale + 0.06,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                }}
                style={{ zIndex, transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
                className={`absolute flex h-[325px] w-[240px] cursor-pointer select-none flex-col overflow-hidden rounded-3xl border transition-colors md:backdrop-blur-md sm:h-[335px] sm:w-[290px] ${
                  isFront
                    ? 'border-cyan-400/55 bg-[#0f172f]/95 shadow-[0_24px_55px_-18px_rgba(6,182,212,0.35)]'
                    : 'border-white/15 bg-[#0d1429]/95 shadow-[0_16px_40px_-15px_rgba(0,0,0,0.7)] hover:border-cyan-400/35'
                }`}
              >
                {/* Deck Card Top Preview */}
                <div
                  className={`relative border-b border-white/10 bg-gradient-to-br ${project.gradient} p-4`}
                >
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-[#0B1020]/60 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-200">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0B1020]/80 p-2.5">
                    <MiniPreview title={project.title} />
                  </div>
                </div>

                {/* Deck Card Info */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-bold text-white">{project.title}</h3>
                  <p className="mt-0.5 text-[11px] font-medium text-cyan-300/90">
                    {project.subtitle}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1 pt-3">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Project Details Bar below the deck */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-6 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-6 text-center backdrop-blur-xl sm:px-8"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
              <Sparkles className="h-3 w-3" /> Selected Project 0{active + 1}
            </div>
            <h3 className="mt-2 text-2xl font-bold text-white">{current.title}</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
              {current.description}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {current.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={current.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                <Github className="h-4 w-4" />
                View Source Code
              </a>
              <a
                href={current.demo}
                target={current.demo.startsWith('http') ? '_blank' : undefined}
                rel={current.demo.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-opacity hover:opacity-90"
              >
                Live / Info
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

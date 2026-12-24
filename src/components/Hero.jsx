import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const FULL_PREFIX = "Hi, I'm ";
const FULL_NAME = "Sujit Kar.";
const FULL_TEXT = FULL_PREFIX + FULL_NAME;

const floatingTags = [
  { label: 'React', pos: 'top-4 left-0 sm:top-8 sm:left-2', delay: 0 },
  { label: 'FastAPI', pos: 'top-10 right-0 sm:top-14 sm:right-2', delay: 1.2 },
  { label: 'AI / RAG', pos: 'bottom-14 left-0 sm:bottom-20 sm:left-0', delay: 2.1 },
  { label: 'Python', pos: 'bottom-12 right-0 sm:bottom-16 sm:right-2', delay: 0.7 },
];

export default function Hero() {
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && charCount === FULL_TEXT.length) {
      delay = 2400;
    } else if (isDeleting && charCount === 0) {
      delay = 450;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < FULL_TEXT.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === FULL_TEXT.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting]);

  const typedPrefix = FULL_PREFIX.slice(0, Math.min(charCount, FULL_PREFIX.length));
  const typedName =
    charCount > FULL_PREFIX.length
      ? FULL_NAME.slice(0, charCount - FULL_PREFIX.length)
      : '';

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Copy */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] font-medium text-cyan-300 sm:mb-6 sm:px-4 sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>BCA Student &middot; Full Stack Developer &middot; AI &amp; ML Enthusiast</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="min-h-[1.2em] text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {typedPrefix}
            <span className="gradient-text">{typedName}</span>
            <motion.span
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
              className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.06em] rounded-full bg-cyan-400 align-baseline shadow-[0_0_12px_#22d3ee]"
              aria-hidden="true"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-3 text-lg font-medium text-slate-200 sm:mt-4 sm:text-2xl"
          >
            Building Digital Experiences with Code &amp; AI.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-base lg:mx-0"
          >
            Aspiring Software Developer pursuing BCA (Hons.) at{' '}
            <span className="text-slate-200">Panskura Banamali College (Autonomous)</span>. I craft
            modern full-stack web apps, FastAPI backends, and intelligent AI/ML solutions focused on
            real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02] hover:shadow-cyan-400/40 sm:px-6 sm:py-3"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/40 hover:bg-white/10 sm:px-6 sm:py-3"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex items-center justify-center gap-3 sm:mt-9 sm:gap-4 lg:justify-start"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Connect
            </span>
            <div className="h-px w-8 bg-white/15" />
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-5 border-t border-white/10 pt-6 sm:gap-8 lg:justify-start"
          >
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">4+</p>
              <p className="text-[11px] text-slate-400 sm:text-xs">Projects Built</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">2</p>
              <p className="text-[11px] text-slate-400 sm:text-xs">Internships</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">2027</p>
              <p className="text-[11px] text-slate-400 sm:text-xs">BCA (Hons.)</p>
            </div>
          </motion.div>
        </div>

        {/* Right Circular Orbital Portrait (No Heavy Box) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative mx-auto flex h-[290px] w-[290px] max-w-full items-center justify-center sm:h-[380px] sm:w-[380px] lg:col-span-5 lg:h-[420px] lg:w-[420px]"
        >
          {/* Zero-blur GPU ambient glow blending photo seamlessly into #0B1020 */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.38) 0%, rgba(6,182,212,0.18) 40%, rgba(147,51,234,0.12) 60%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Outer slow-rotating dashed orbital ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            style={{ willChange: 'transform' }}
            className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-cyan-400/25 sm:inset-2"
            aria-hidden="true"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span className="absolute -bottom-1 left-1/3 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
          </motion.div>

          {/* Inner counter-rotating subtle arc ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            style={{ willChange: 'transform' }}
            className="pointer-events-none absolute inset-6 rounded-full border border-white/10 border-t-blue-400/60 border-r-cyan-400/40 sm:inset-8"
            aria-hidden="true"
          />

          {/* Circular Portrait with thin luminous ring */}
          <div className="relative z-10 h-[200px] w-[200px] rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-500 p-[3px] shadow-[0_0_55px_rgba(37,99,235,0.45)] sm:h-[268px] sm:w-[268px] lg:h-[296px] lg:w-[296px]">
            <div className="h-full w-full overflow-hidden rounded-full bg-[#0B1020] p-1 sm:p-1.5">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src="/profile.jpg"
                  alt="Sujit Kar"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Floating Tech Pills */}
          {floatingTags.map((tag) => (
            <motion.div
              key={tag.label}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: tag.delay, ease: 'easeInOut' }}
              style={{ willChange: 'transform' }}
              className={`absolute ${tag.pos} z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0e162e]/95 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-200 shadow-lg shadow-black/40 md:bg-[#0e162e]/85 md:backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-xs`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {tag.label}
            </motion.div>
          ))}

          {/* Minimal Availability Pill anchored under circle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="absolute bottom-0 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/25 bg-[#0d152a]/95 px-3.5 py-1 text-[11px] font-medium text-slate-200 shadow-xl md:bg-[#0d152a]/90 md:backdrop-blur-md sm:bottom-2 sm:px-4 sm:py-1.5 sm:text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open for Internships
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

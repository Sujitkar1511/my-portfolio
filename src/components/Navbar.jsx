import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { navLinks } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const scrollPos = window.scrollY + 140;
        for (const link of navLinks) {
          const el = document.querySelector(link.href);
          if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
            setActive(link.href);
            break;
          }
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1020]/95 md:bg-[#0B1020]/80 md:backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Clean Developer Wordmark Logo */}
        <a href="#home" className="group inline-flex items-center gap-1 font-mono text-base font-semibold tracking-tight text-white">
          <span className="text-cyan-400 transition-transform duration-300 group-hover:-translate-x-0.5">&lt;</span>
          <span className="font-display text-lg font-bold">
            Sujit<span className="gradient-text">Kar</span>
          </span>
          <span className="text-purple-400 transition-transform duration-300 group-hover:translate-x-0.5">/&gt;</span>
        </a>

        {/* Open Minimal Links with Sliding Glowing Underline (No Pill Box) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Refined Outlined Glass CTA */}
        <div className="flex items-center gap-3">
          <a
            href="/Sujit_Kar_CV.pdf"
            download="Sujit_Kar_CV.pdf"
            className="group relative hidden items-center gap-2 overflow-hidden rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-200 backdrop-blur-md transition-all hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] sm:inline-flex cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            <span>Resume</span>
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Bottom Hairline + Scroll Progress Light Bar */}
      <div className="relative h-px w-full bg-white/[0.06]">
        <motion.div
          style={{ scaleX: progressScale, transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.75)]"
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-white/10 bg-[#0B1020]/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    active === link.href
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/Sujit_Kar_CV.pdf"
                download="Sujit_Kar_CV.pdf"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cyan-200"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

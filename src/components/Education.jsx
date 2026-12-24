import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, School } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList } from '../data/portfolioData';

export default function Education() {
  const [openIdx, setOpenIdx] = useState(0); // BCA open by default

  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Background"
          subtitle="Click any row to expand full academic details."
        />

        {/* Minimal Expandable Accordion — No Cards */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {educationList.map((edu, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={edu.degree} className="group">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-cyan-200 cursor-pointer sm:py-7"
                >
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-xs text-cyan-400 shrink-0 w-16">
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`text-base font-bold transition-colors sm:text-xl ${
                          isOpen ? 'gradient-text' : 'text-white group-hover:text-cyan-200'
                        }`}
                      >
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                        {edu.institution}
                        <span className="ml-2 font-mono font-semibold text-cyan-300 sm:hidden">
                          &middot; {edu.scorePercent}%
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                    <span className="hidden font-mono text-sm font-bold text-cyan-300 sm:inline">
                      {edu.scorePercent}%
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300'
                          : 'border-white/15 bg-white/5 text-slate-300 group-hover:border-cyan-400/40'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-0 sm:pl-[88px] md:grid-cols-12">
                        <div className="space-y-2 md:col-span-8">
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
                            <School className="h-4 w-4 text-cyan-400" />
                            <span>{edu.institution}</span>
                            <span className="text-slate-600">&middot;</span>
                            <span className="text-slate-400">{edu.university}</span>
                          </div>

                          <div className="flex items-center gap-2 font-mono text-xs text-purple-300">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{edu.period}</span>
                          </div>

                          <ul className="space-y-1 pt-2">
                            {edu.details.map((line) => (
                              <li key={line} className="text-sm text-slate-400">
                                — {line}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col justify-center md:col-span-4">
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                            <span className="text-slate-400">{edu.status}</span>
                            <span className="font-bold text-cyan-300">{edu.scoreLabel}</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${edu.scorePercent}%` }}
                              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

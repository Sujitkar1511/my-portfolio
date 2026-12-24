import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Rocket, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo } from '../data/portfolioData';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Coding & Architecture',
    desc: 'Building structured, maintainable full-stack applications across frontend and backend.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    desc: 'Exploring RAG pipelines, embeddings, vector databases, and practical ML models.',
  },
  {
    icon: Rocket,
    title: 'Problem-Solving Mindset',
    desc: 'Breaking down real-world challenges into simple, useful digital solutions.',
  },
  {
    icon: Award,
    title: 'Continuous Learning',
    desc: 'Certified in DCAAE and constantly leveling up through internships and projects.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Passionate about"
          highlight="Code & AI"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="text-lg font-medium leading-relaxed text-slate-100">
              I&apos;m <span className="text-cyan-300">{personalInfo.name}</span>, a motivated BCA
              (Hons.) student at{' '}
              <span className="text-white">{personalInfo.college}</span>, affiliated with{' '}
              <span className="text-white">{personalInfo.university}</span>.
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              With a strong foundation in programming and software development, I have hands-on
              exposure to full-stack web development, Python, FastAPI, databases, and Artificial
              Intelligence through internships and real-world projects.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              I thrive on solving problems, learning modern technologies quickly, and collaborating
              with teams to build reliable software that makes everyday workflows smarter and faster.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/10 pt-6">
              {['Quick Learner', 'Problem-Solving', 'Teamwork', 'Adaptability'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card flex items-start gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/25 to-purple-500/25 border border-white/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

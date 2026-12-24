import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Calculator,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  Layout,
  Presentation,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

// Easily update your proficiency % (level) below anytime!
const skillSections = [
  {
    title: 'Programming',
    icon: Code2,
    accent: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'C', level: 90, color: '#38bdf8', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'C++', level: 90, color: '#60a5fa', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'Java', level: 90, color: '#fb923c', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Python', level: 70, color: '#facc15', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'C#', level: 90, color: '#a855f7', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
    ],
  },
  {
    title: 'Frontend',
    icon: Layout,
    accent: 'from-cyan-400 to-sky-500',
    skills: [
      { name: 'HTML', level: 90, color: '#f97316', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS', level: 80, color: '#38bdf8', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', level: 70, color: '#facc15', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'React', level: 70, color: '#22d3ee', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    accent: 'from-purple-500 to-blue-500',
    skills: [
      { name: 'Python', level: 70, color: '#facc15', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'FastAPI', level: 80, color: '#2dd4bf', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'Node.js', level: 60, color: '#4ade80', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'ASP.NET', level: 80, color: '#60a5fa', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: '.NET', level: 90, color: '#a855f7', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    accent: 'from-blue-500 to-indigo-400',
    skills: [
      { name: 'PostgreSQL', level: 80, color: '#60a5fa', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', level: 70, color: '#4ade80', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL', level: 82, color: '#38bdf8', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    accent: 'from-sky-400 to-blue-600',
    skills: [
      { name: 'Git', level: 84, color: '#fb7185', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', level: 88, color: '#e2e8f0', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invert: true },
      { name: 'VS Code', level: 92, color: '#38bdf8', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Postman', level: 76, color: '#fb923c', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
    ],
  },
  {
    title: 'MS Office & Accounting',
    icon: FileSpreadsheet,
    accent: 'from-emerald-400 to-cyan-500',
    skills: [
      { name: 'MS Word', level: 90, color: '#3b82f6', fallbackIcon: FileText },
      { name: 'MS PowerPoint', level: 88, color: '#f97316', fallbackIcon: Presentation },
      { name: 'MS Excel', level: 86, color: '#22c55e', fallbackIcon: FileSpreadsheet },
      { name: 'Tally', level: 84, color: '#06b6d4', fallbackIcon: Calculator },
    ],
  },
];

function getLevelLabel(level) {
  if (level >= 85) return 'Advanced';
  if (level >= 72) return 'Intermediate';
  return 'Familiar';
}

function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (skill.icon && !failed) {
    return (
      <img
        src={skill.icon}
        alt={skill.name}
        onError={() => setFailed(true)}
        className={`h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110 ${
          skill.invert ? 'brightness-0 invert' : ''
        }`}
      />
    );
  }

  const Fallback = skill.fallbackIcon || Code2;
  return (
    <Fallback
      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
      style={{ color: skill.color }}
    />
  );
}

function SkillCard({ skill, groupTitle, idx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    let rafId;
    if (!inView) {
      setDisplayLevel(0);
      return;
    }

    const duration = 950;
    const delayMs = idx * 45;
    let startTime = null;

    const timer = setTimeout(() => {
      const step = (now) => {
        if (!startTime) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayLevel(Math.round(eased * skill.level));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, skill.level, idx]);

  return (
    <motion.div
      ref={ref}
      key={`${groupTitle}-${skill.name}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.35, delay: idx * 0.04 }}
      whileHover={{ y: -3 }}
      className="glass-card group relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <SkillIcon skill={skill} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">{skill.name}</h4>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {getLevelLabel(skill.level)}
            </p>
          </div>
        </div>

        <span
          className="font-mono text-sm font-bold tabular-nums"
          style={{ color: skill.color }}
        >
          {displayLevel}%
        </span>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: inView ? `${skill.level}%` : '0%' }}
          transition={{
            duration: 0.95,
            ease: [0.22, 1, 0.36, 1],
            delay: idx * 0.045,
          }}
          className="relative h-full overflow-hidden rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}, #38bdf8)`,
            boxShadow: `0 0 12px ${skill.color}66`,
          }}
        >
          <span
            className="animate-bar-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My Engineering"
          highlight="Toolkit"
          subtitle="Organized by category with my current proficiency across languages, frameworks, databases, and AI."
        />

        <div className="space-y-12">
          {skillSections.map((group) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
              >
                {/* Category Header */}
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg shadow-blue-900/30`}
                  >
                    <GroupIcon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {group.title}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                    {group.skills.length}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                </div>

                {/* Category Skill Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.skills.map((skill, idx) => (
                    <SkillCard
                      key={`${group.title}-${skill.name}`}
                      skill={skill}
                      groupTitle={group.title}
                      idx={idx}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

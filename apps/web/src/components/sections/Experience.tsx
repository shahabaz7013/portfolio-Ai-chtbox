import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionWrapper } from '../ui/SectionWrapper';
import { fadeInUp } from '../../lib/animations';

interface Experience {
  id: number;
  role: string;
  company: string;
  client: string;
  project: string;
  projectUrl: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Software Engineer',
    company: 'XIT Solutions Inc.',
    client: 'Complyia',
    project: 'Complyia – Enterprise Compliance Platform',
    projectUrl: 'https://www.google.com/search?q=Complyia+compliance+management+platform',
    period: 'Jan 20, 2026 – Present',
    location: 'Remote',
    summary: 'Enterprise-scale monorepo compliance platform for regulatory tracking, reporting, and documentation with secure role-based access and high-volume enterprise data workflows.',
    bullets: [
      'Led frontend system architecture using Nx monorepo and micro-frontend architecture; delivered Multimodal RAG-based AI applications and built AI-powered POCs using Cursor AI.',
      'Built scalable systems with React 18, Tailwind CSS, ShadCN UI including D3.js visualizations rendering 1,000+ nodes, list virtualization, and AG Grid Enterprise data grids.',
      'Reduced bundle size by 30% using Knip; implemented React Hook Form + Zod for form architecture; maintained Storybook component library and Docusaurus documentation.',
    ],
    tags: ['React 18', 'TypeScript', 'Nx Monorepo', 'Micro-Frontend', 'Vite', 'Tailwind CSS', 'ShadCN UI', 'Radix UI', 'Zustand', 'TanStack Query', 'Azure MSAL', 'D3.js', 'AG Grid Enterprise', 'React Hook Form', 'Zod', 'Storybook', 'Playwright', 'Vitest', 'Cursor AI', 'Multimodal RAG'],
  },
  {
    id: 2,
    role: 'Jr Software Engineer (Intern / Full Time)',
    company: 'XIT Solutions Inc.',
    client: 'Complyia',
    project: 'Complyia – Enterprise Compliance Platform',
    projectUrl: 'https://www.google.com/search?q=Complyia+compliance+management+platform',
    period: 'March 2024 – Jan 2026',
    location: 'Remote',
    summary: 'Contributed to the development of enterprise-scale compliance platform for regulatory tracking and documentation workflows.',
    bullets: [
      'Developed and maintained scalable frontend features using React 18, Tailwind CSS, and ShadCN UI.',
      'Assisted in implementing micro-frontend architecture within an Nx monorepo structure.',
      'Collaborated with senior engineers to build AI-powered POCs and optimize frontend performance.',
    ],
    tags: ['React 18', 'TypeScript', 'Tailwind CSS', 'ShadCN UI', 'Zustand', 'TanStack Query', 'Git', 'Agile'],
  }
];

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(experiences[0].id);

  return (
    <SectionWrapper id="experience">
      <motion.div variants={fadeInUp} className="mb-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience</h2>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          2+ years building enterprise-grade frontends across compliance, tax, healthcare, and SaaS domains.
        </p>
      </motion.div>

      <div className="space-y-4 max-w-5xl mx-auto">
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            variants={fadeInUp}
            className={`border rounded-2xl overflow-hidden transition-colors ${expandedId === exp.id
              ? 'bg-white/5 border-primary/50'
              : 'bg-transparent border-white/10 hover:border-white/20'
              }`}
          >
            <button
              onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
              className="w-full px-6 py-5 md:px-8 md:py-6 flex flex-col md:flex-row md:items-center justify-between text-left group gap-4"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-primary transition-colors whitespace-normal">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="text-primary font-semibold text-sm md:text-base">{exp.company}</span>
                  {exp.client && (
                    <div className="flex items-center gap-2">
                      <span className="text-white/30 hidden md:inline">·</span>
                      <span className="text-[10px] md:text-xs font-medium text-secondary/90 bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                        Client: {exp.client}
                      </span>
                    </div>
                  )}
                </div>
                {exp.location && (
                  <div className="text-[10px] md:text-xs text-white/40 mt-1">{exp.location}</div>
                )}
              </div>
              <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 mt-2 md:mt-0">
                <div className="text-xs font-medium text-text-muted bg-white/5 px-3 py-1 md:px-4 md:py-1.5 rounded-full whitespace-nowrap">
                  {exp.period}
                </div>
                <svg
                  className={`w-4 h-4 text-white/40 transition-transform duration-300 ${expandedId === exp.id ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            <AnimatePresence>
              {expandedId === exp.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-8 pb-8 pt-2 border-t border-white/5">
                    {/* Project name + link */}
                    <div className="flex items-center gap-2 mt-4 mb-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/30">Project</span>
                      <a
                        href={exp.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-sm font-semibold text-primary hover:text-primary-hover underline underline-offset-2 transition-colors"
                      >
                        {exp.project} ↗
                      </a>
                    </div>

                    {/* Project summary */}
                    <p className="text-text-muted text-sm leading-relaxed mb-4">{exp.summary}</p>

                    {/* Bullet responsibilities */}
                    <ul className="space-y-2 mb-5">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2 text-sm text-text-muted leading-relaxed">
                          <span className="text-primary mt-1 shrink-0">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold px-2 py-1 bg-white/10 rounded text-white/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};


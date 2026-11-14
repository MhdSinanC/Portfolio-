import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, GitBranch, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { SectionHeading } from '../ui/SectionHeading';

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Profile & Philosophy"
          title="Engineering with"
          highlight="Intent & Precision"
          subtitle="A perspective on software craftsmanship, system architecture, and building tools people enjoy using."
        />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Main Story Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800">
                  <User className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-500">
                  Engineering Mindset
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white leading-tight mb-4 tracking-tight">
                From curiosity to production-ready software.
              </h3>

              <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                <p>
                  I'm <strong className="text-zinc-950 dark:text-white font-semibold">Muhammed Sinan C</strong>, a full-stack engineer driven by an obsession with writing clean, resilient code and building delightful user experiences.
                </p>
                <p>
                  My work spans the modern web landscape: from real-time communication systems powered by WebSockets to strictly-typed MERN platforms and high-speed motion interfaces.
                </p>
                <p>
                  I believe exceptional software is where architectural integrity meets visual refinement. I ensure that every API contract is strongly typed, every state mutation is predictable, and every UI interaction feels crisp and intentional.
                </p>
              </div>
            </div>

            {/* Quick check highlights */}
            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {personalInfo.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-zinc-950 dark:text-white shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bento Stat & Culture Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Stat Matrix Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800">
                  <GitBranch className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-500">
                  Key Metrics
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {personalInfo.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-zinc-50/70 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200 mt-1">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {stat.description}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Core Values / Work Ethic Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800">
                  <Award className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-500">
                  Core Standards
                </span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-white mt-2 shrink-0" />
                  <span><strong>Simplicity over cleverness:</strong> Code should be easy to read, test, and maintain six months from now.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-white mt-2 shrink-0" />
                  <span><strong>Instant user feedback:</strong> Sub-second responses, optimistic state updates, and clear error recovery.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-white mt-2 shrink-0" />
                  <span><strong>Continuous learning:</strong> Constantly refining patterns across React 19, Vite, and containerization.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

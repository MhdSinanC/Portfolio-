import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Code2, ShieldCheck, Zap, Cpu } from 'lucide-react';
import { skillsData } from '../../data/skillsData';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Code2: Code2,
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical"
          highlight="Arsenal & Practices"
          subtitle="A disciplined stack focused on full-stack type safety, real-time networking, cloud orchestration, and responsive motion."
        />

        {/* Competency Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {skillsData.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2;

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      {category.category}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills List with Proficiency Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3.5 rounded-2xl bg-zinc-50/70 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 font-mono">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 font-semibold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Micro progress indicator */}
                      <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.15 }}
                          className="h-full bg-zinc-900 dark:bg-white rounded-full"
                        />
                      </div>

                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                        {skill.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Philosophy Value Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-3xl p-8 sm:p-10 border border-zinc-200 dark:border-zinc-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white flex items-center justify-center mb-3 border border-zinc-200 dark:border-zinc-800">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-zinc-950 dark:text-white text-base">Type Safety & Robustness</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                Zero tolerance for untyped contracts. Unified schema interfaces from database collections through API controllers to React view models.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white flex items-center justify-center mb-3 border border-zinc-200 dark:border-zinc-800">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-zinc-950 dark:text-white text-base">Performance & Motion</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                Hardware-accelerated CSS and Framer Motion pipelines paired with inertial smooth scroll engines for visceral user delight.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white flex items-center justify-center mb-3 border border-zinc-200 dark:border-zinc-800">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-zinc-950 dark:text-white text-base">Real-Time Event Streams</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                Bi-directional WebSocket pipelines with Socket.io handling chat events, online presence indicators, and low-latency state sync.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

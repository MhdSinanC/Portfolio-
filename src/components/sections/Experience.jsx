import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { experienceTimeline } from '../../data/skillsData';
import { SectionHeading } from '../ui/SectionHeading';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Milestones"
          title="Practical"
          highlight="Experience & Shipping"
          subtitle="A track record of building production projects, shipping modern web applications, and contributing to open-source software."
        />

        <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {experienceTimeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-zinc-950 border-4 border-zinc-950 dark:border-white shadow-xs group-hover:scale-115 transition-transform duration-200" />

              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.year}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 font-mono">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mt-2 tracking-tight">
                  {item.role}
                </h3>

                <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 mb-3">
                  {item.company}
                </p>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

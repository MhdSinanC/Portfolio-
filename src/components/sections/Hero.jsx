import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Copy, Check, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { Button } from '../ui/Button';

export const Hero = () => {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Swiss Minimalist Hero Typography */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
        >
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold">{personalInfo.title}</span>
            <span className="text-zinc-400 dark:text-zinc-600">•</span>
            <span className="text-zinc-600 dark:text-zinc-400">Available Now</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]"
          >
            Muhammed <span className="gradient-text-primary">Sinan C</span>.
            <br />
            <span className="text-2xl sm:text-3xl md:text-4xl font-semibold text-zinc-700 dark:text-zinc-300 block mt-3 tracking-tight">
              Software Engineer & MERN Specialist.
            </span>
          </motion.h1>

          {/* Lead Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-normal"
          >
            Focused on end-to-end type safety, real-time WebSocket systems, and high-performance interactive web architecture. Building resilient full-stack applications with clean maintainable structure.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
          >
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              icon={ArrowDown}
              iconPosition="right"
            >
              View Work
            </Button>

            <Button
              href="#contact"
              variant="secondary"
              size="lg"
            >
              Get In Touch
            </Button>

            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick email copy badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 flex items-center gap-2 text-xs text-zinc-500 font-mono"
          >
            <span>Email:</span>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 font-mono text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors"
            >
              <span>{personalInfo.email}</span>
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
            </button>
            {copied && <span className="text-emerald-500 text-[11px] font-sans font-medium">Copied</span>}
          </motion.div>
        </motion.div>

        {/* Right Column: Swiss Monochrome Architectural HUD Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Glass Card Container */}
          <div className="relative glass-card rounded-2xl p-6 sm:p-7 shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="ml-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                  developer.manifest.ts
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Code / Specs Block */}
            <div className="space-y-3 font-mono text-xs leading-relaxed">
              <div className="text-zinc-400 dark:text-zinc-600">// Technical Specification</div>
              
              <div className="space-y-1">
                <p>
                  <span className="text-zinc-500 dark:text-zinc-400">export const</span>{' '}
                  <span className="text-zinc-900 dark:text-zinc-100 font-bold">engineer</span> = &#123;
                </p>
                
                <p className="pl-4">
                  <span className="text-zinc-500 dark:text-zinc-400">fullName:</span>{' '}
                  <span className="text-zinc-900 dark:text-zinc-200 font-semibold">"{personalInfo.name}"</span>,
                </p>

                <p className="pl-4">
                  <span className="text-zinc-500 dark:text-zinc-400">coreStack:</span> [
                  <span className="text-zinc-800 dark:text-zinc-300">"React 19"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"TypeScript"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"Node.js"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"Express"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"MongoDB"</span>],
                </p>

                <p className="pl-4">
                  <span className="text-zinc-500 dark:text-zinc-400">capabilities:</span> [
                  <span className="text-zinc-800 dark:text-zinc-300">"WebSockets"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"Strict DTOs"</span>,{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">"Framer Motion"</span>],
                </p>

                <p className="pl-4">
                  <span className="text-zinc-500 dark:text-zinc-400">publicRepos:</span>{' '}
                  <span className="text-zinc-950 dark:text-white font-bold">37</span>,
                </p>

                <p className="pl-4">
                  <span className="text-zinc-500 dark:text-zinc-400">status:</span>{' '}
                  <span className="text-zinc-900 dark:text-zinc-200 font-medium">"Ready for Hire"</span>
                </p>

                <p>&#125;;</p>
              </div>

              {/* Minimalist Micro Metrics inside Terminal */}
              <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-3 text-left">
                <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-500 uppercase font-mono">Architecture</div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white font-sans mt-0.5">Real-Time</div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">Socket.io + Zustand</div>
                </div>

                <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800">
                  <div className="text-[10px] text-zinc-500 uppercase font-mono">Type Safety</div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white font-sans mt-0.5">100% Strict</div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">End-to-End TS</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

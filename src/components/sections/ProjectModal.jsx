import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Activity } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const ProjectModal = ({ project, onClose }) => {
  // Lock background scroll when modal is open and handle Escape key
  useEffect(() => {
    if (!project) return;

    // Prevent background scrolling and compensate for scrollbar jump
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  const modalContent = (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto overscroll-contain"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Backdrop - sits on top of everything (including header) at z-[100] */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md touch-none"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-3xl glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 my-auto z-10 max-h-[85vh] sm:max-h-[90vh] overflow-y-auto overscroll-contain"
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="default" size="sm">{project.category}</Badge>
                {project.metric && (
                  <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 font-medium">
                    ⚡ {project.metric}
                  </span>
                )}
              </div>
              <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                {project.subtitle}
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <div className="mt-6 space-y-6 text-zinc-700 dark:text-zinc-300">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2 font-mono flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                Project Overview
              </h4>
              <p className="text-sm sm:text-base leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Architecture Highlights */}
            {project.architecture && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3 font-mono flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Technical Architecture & Decisions
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.architecture.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-zinc-950 dark:text-white shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2 font-mono flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <Button
                    href={project.liveUrl}
                    target="_blank"
                    variant="primary"
                    size="md"
                    icon={ExternalLink}
                    iconPosition="right"
                  >
                    View Live Deployment
                  </Button>
                )}

                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    variant="secondary"
                    size="md"
                    icon={Github}
                  >
                    Source Code
                  </Button>
                )}
              </div>

              <Button
                onClick={onClose}
                variant="outline"
                size="md"
              >
                Close
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

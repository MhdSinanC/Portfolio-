import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, Linkedin, Github, MessageSquare, MapPin, ExternalLink, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../../data/personalInfo';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#09090b', '#71717a', '#ffffff']
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const getEncodedData = () => {
    const subjectText = formState.subject || 'Opportunity';
    const bodyText = `Hi, i am ${formState.name}\n\n${formState.message}`;
    return {
      subject: encodeURIComponent(subjectText),
      body: encodeURIComponent(bodyText),
    };
  };

  const triggerMailto = () => {
    const { subject, body } = getEncodedData();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  const getGmailWebUrl = () => {
    const { subject, body } = getEncodedData();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${subject}&body=${body}`;
  };

  const handleCopyFullMessage = () => {
    const fullText = `To: ${personalInfo.email}\nSubject: ${formState.subject}\n\nHi, i am ${formState.name}\n\n${formState.message}`;
    navigator.clipboard.writeText(fullText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2500);
  };

  const isMobileDevice = () => {
    if (typeof window === 'undefined') return false;
    return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (isMobileDevice()) {
      // Mobile: launch native mail/Gmail app
      triggerMailto();
    } else {
      // Desktop / PC: open Gmail Web directly in a new tab without Windows app prompts
      window.open(getGmailWebUrl(), '_blank', 'noopener,noreferrer');
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#09090b', '#71717a', '#ffffff']
      });
    }, 400);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Direct Connection"
          title="Initiate"
          highlight="Conversation"
          subtitle="Currently open to Full-Stack Engineer, MERN Developer, and Frontend Specialist opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Contact & Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-4">
                <span className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-500">
                  Direct Inquiries
                </span>
              </div>

              <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight">
                Have an opportunity?
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                I am actively interviewing for <strong className="text-zinc-950 dark:text-white">Software Engineer</strong>, <strong className="text-zinc-950 dark:text-white">Full-Stack MERN</strong>, and <strong className="text-zinc-950 dark:text-white">Frontend Developer</strong> roles.
              </p>

              {/* 1-Click Copy Email Card */}
              <div className="p-4 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="overflow-hidden">
                  <div className="text-[11px] font-mono text-zinc-500 uppercase">
                    Primary Email
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-bold text-zinc-950 dark:text-white truncate">
                    {personalInfo.email}
                  </div>
                </div>

                <Button
                  onClick={handleCopyEmail}
                  variant={copied ? "secondary" : "primary"}
                  size="sm"
                  className="w-full sm:w-auto shrink-0"
                  icon={copied ? Check : Copy}
                >
                  {copied ? "Copied" : "Copy Email"}
                </Button>
              </div>

              {/* Status details */}
              <div className="mt-6 pt-6 border-t border-zinc-200/80 dark:border-zinc-800 space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span><strong>Availability:</strong> Immediate (Open to Remote & Global)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span><strong>Location:</strong> {personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Social Connection Cards */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <Linkedin className="w-5 h-5 text-zinc-900 dark:text-white" />
                  <span className="text-xs text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform font-mono">↗</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">LinkedIn</div>
                  <div className="text-[11px] text-zinc-500 font-mono">/in/muhammedsinanc</div>
                </div>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <Github className="w-5 h-5 text-zinc-950 dark:text-white" />
                  <span className="text-xs text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform font-mono">↗</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-950 dark:text-white">GitHub</div>
                  <div className="text-[11px] text-zinc-500 font-mono">37+ Repositories</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Form with Smart Mailto & Gmail Dispatch */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-zinc-200 dark:border-zinc-800 relative"
          >
            {submitted ? (
              <div className="py-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 border border-emerald-500/20">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight">
                  {isMobileDevice() ? "Email App Launched!" : "Draft Opened in Gmail Web!"}
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed mb-6 font-normal">
                  {isMobileDevice()
                    ? `Your mail app was launched with your message pre-filled to ${personalInfo.email}. Simply tap "Send".`
                    : `A Gmail tab was opened with your message pre-filled to ${personalInfo.email}. Simply click "Send" in Gmail.`}
                </p>

                {/* Direct Action Choices (Gmail Web + Native App + Copy) */}
                <div className="w-full max-w-md p-4 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 space-y-2.5 mb-6 text-left">
                  <div className="text-[11px] font-mono uppercase text-zinc-500">
                    Alternative Sending Options:
                  </div>

                  {/* Gmail in Browser */}
                  <a
                    href={getGmailWebUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-white hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors cursor-pointer group"
                  >
                    <span className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-rose-500" />
                      <span>Open directly in Gmail Web</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  {/* Re-trigger Native Mail App */}
                  <button
                    onClick={triggerMailto}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-white hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-indigo-500" />
                      <span>Re-launch Native Mail App</span>
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">mailto:</span>
                  </button>

                  {/* Copy Form Content */}
                  <button
                    onClick={handleCopyFullMessage}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-white hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      {copiedMessage ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-zinc-500" />}
                      <span>{copiedMessage ? "Copied to Clipboard!" : "Copy Full Message Text"}</span>
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">Clipboard</span>
                  </button>
                </div>

                <Button
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', email: '', subject: '', message: '' });
                  }}
                  variant="outline"
                  size="sm"
                >
                  Write Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-zinc-950 dark:text-white" />
                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">
                    Send a Message
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full-Stack Engineer Opportunity"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about the role, technical challenge, or team..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-2"
                  disabled={isSubmitting}
                  icon={Send}
                  iconPosition="right"
                >
                  {isSubmitting ? "Opening Mail..." : "Send Message via Email"}
                </Button>

                <p className="text-[11px] text-center text-zinc-500 font-mono mt-2">
                  Drafts directly to {personalInfo.email} with pre-filled message
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

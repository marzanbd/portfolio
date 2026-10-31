import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';
import { saveInquiry } from '../firebase/firestore';

interface CosmicFooterProps {
  onCopyText: (value: string, label: string) => void;
  onOpenTerminal: () => void;
}

export const CosmicFooter: React.FC<CosmicFooterProps> = ({
  onCopyText,
  onOpenTerminal,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please complete all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const docId = await saveInquiry({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      setFeedback({
        type: 'success',
        text: `Application received & stored in Firestore (ID: ${docId.slice(0, 8)}...). Marzan will review and reach out shortly.`,
      });
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg = err instanceof Error ? err.message : 'Submission failed. Please check network or security rules.';
      setFeedback({ type: 'error', text: msg });
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-20 px-4 sm:px-6 overflow-hidden border-t border-white/[0.08]"
    >
      {/* SpaceX Planetary Eclipse Horizon Glow & Razor-Sharp Orbital Rim Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 planet-horizon-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 left-1/2 -translate-x-1/2 w-[150%] max-w-[1500px] h-80 rounded-[100%] border-t border-white/[0.28] bg-gradient-to-t from-white/[0.07] via-white/[0.02] to-transparent shadow-[0_-28px_100px_rgba(255,255,255,0.14)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Telemetry Tag */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.1] font-mono text-[10px] tracking-[0.24em] text-[#A1A1AA] uppercase mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>[ 08 // DIRECT UPLINK &amp; CLIENT DISPATCH ]</span>
        </motion.div>

        {/* Main CTA in Balanced xAI Metallic Font */}
        <motion.h2
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.08 }}
          className="font-display font-light text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] uppercase leading-[1.15] max-w-3xl xai-metallic-text"
        >
          READY TO COLLABORATE ON INFRASTRUCTURE &amp; CODE?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.16 }}
          className="mt-4 font-sans font-light text-xs sm:text-sm md:text-base text-[#A1A1AA] max-w-xl leading-relaxed"
        >
          Available for System Integration, Cloud &amp; DevOps Engineering, and Full-Stack Development roles globally and across Bangladesh.
        </motion.p>

        {/* Precision Tactical Contact Matrix (Original GitHub, LinkedIn, WhatsApp & Email icons preserved) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-2xl"
        >
          {/* WhatsApp Direct Tactical Card */}
          <div className="group flex items-center rounded-lg bg-white text-[#050507] p-1 shadow-[0_0_32px_rgba(255,255,255,0.2)]">
            <a
              href={PROFILE_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-between px-4 py-3 rounded-md hover:bg-black/5 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <GlassIcon name="whatsapp" className="w-4 h-4 text-[#050507]" />
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] block opacity-65">
                    CH_01 // WHATSAPP DIRECT
                  </span>
                  <span className="font-mono text-xs sm:text-[13px] font-medium">
                    {PROFILE_DATA.phone}
                  </span>
                </div>
              </div>
              <GlassIcon name="external-link" className="w-4 h-4 text-[#050507]" />
            </a>
            <button
              type="button"
              onClick={() => onCopyText(PROFILE_DATA.phone, 'WhatsApp / Phone')}
              title="Copy Phone Number"
              className="p-3 rounded-md hover:bg-black/10 transition-colors border-l border-black/10"
            >
              <GlassIcon name="copy" className="w-4 h-4 text-[#050507]" />
            </button>
          </div>

          {/* Email Direct + Quick Copy Tactical Card */}
          <div className="group flex items-center rounded-lg bg-[#09090D] border border-white/[0.14] hover:border-white/[0.34] text-white p-1 transition-colors">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="flex-1 flex items-center justify-between px-4 py-3 rounded-md hover:bg-white/[0.04] transition-colors text-left overflow-hidden"
            >
              <div className="flex items-center gap-3 min-w-0">
                <GlassIcon name="new-post" className="w-4 h-4 text-white/85" />
                <div className="truncate">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] block text-[#71717A]">
                    CH_02 // DIRECT EMAIL
                  </span>
                  <span className="font-mono text-xs sm:text-[13px] font-light truncate block text-white">
                    {PROFILE_DATA.email}
                  </span>
                </div>
              </div>
              <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] shrink-0" />
            </a>
            <button
              type="button"
              onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
              title="Copy Email Address"
              className="p-3 rounded-md hover:bg-white/[0.08] text-[#A1A1AA] hover:text-white transition-colors border-l border-white/[0.08]"
            >
              <GlassIcon name="copy" className="w-4 h-4" />
            </button>
          </div>

          {/* GitHub Profile Tactical Card */}
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-5 py-3.5 rounded-lg bg-[#09090D]/90 hover:bg-white/[0.05] border border-white/[0.1] hover:border-white/[0.28] transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <GlassIcon name="github" className="w-4 h-4 text-white/85" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] block text-[#71717A]">
                  CH_03 // GITHUB REPOSITORIES
                </span>
                <span className="font-mono text-xs sm:text-[13px] text-white font-light">
                  github.com/johnsmith68268-prog
                </span>
              </div>
            </div>
            <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] group-hover:text-white" />
          </a>

          {/* LinkedIn Profile Tactical Card */}
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-5 py-3.5 rounded-lg bg-[#09090D]/90 hover:bg-white/[0.05] border border-white/[0.1] hover:border-white/[0.28] transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <GlassIcon name="linkedin" className="w-4 h-4 text-white/85" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] block text-[#71717A]">
                  CH_04 // LINKEDIN NETWORK
                </span>
                <span className="font-mono text-xs sm:text-[13px] text-white font-light">
                  md-abdullah-al-marjan
                </span>
              </div>
            </div>
            <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] group-hover:text-white" />
          </a>
        </motion.div>

        {/* Client Application & Project Inquiry Form (Saved directly to Cloud Firestore) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 w-full max-w-2xl rounded-lg bg-[#09090D]/90 border border-white/[0.1] p-5 sm:p-6 text-left shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/90">
                DISPATCH INQUIRY // CLIENT APPLICATION TO FIRESTORE
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#71717A]">
              FIRESTORE_SECURED
            </span>
          </div>

          <form onSubmit={handleSubmitInquiry} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider text-[#71717A] mb-1">
                  Your Name / Organization
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe / Tech Corp"
                  className="w-full bg-[#050507] border border-white/[0.1] focus:border-white/40 rounded px-3 py-2 text-xs font-mono text-white placeholder-[#52525B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider text-[#71717A] mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  className="w-full bg-[#050507] border border-white/[0.1] focus:border-white/40 rounded px-3 py-2 text-xs font-mono text-white placeholder-[#52525B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[9px] uppercase tracking-wider text-[#71717A] mb-1">
                Project Scope / Message
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Details about your infrastructure, DevOps, or development requirements..."
                className="w-full bg-[#050507] border border-white/[0.1] focus:border-white/40 rounded px-3 py-2 text-xs font-mono text-white placeholder-[#52525B] focus:outline-none resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`font-mono text-[10px] p-2.5 rounded border ${
                  feedback.type === 'success'
                    ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/30'
                    : 'text-red-400 bg-red-950/20 border-red-500/30'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="font-mono text-[9px] text-[#52525B]">
                DESTINATION // portfolio-marzan:inquiries
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white text-[#050507] hover:bg-white/90 disabled:opacity-50 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors"
              >
                <span>{isSubmitting ? 'DISPATCHING...' : 'TRANSMIT INQUIRY'}</span>
                <GlassIcon name="arrow-right" className="w-3.5 h-3.5 text-[#050507]" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Bottom Copyright & System Status Bar */}
        <div className="mt-16 pt-6 border-t border-white/[0.08] w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono font-light text-[#71717A]">
          <p>
            © 2026 MD ABDULLAH AL MARZAN // SYSTEM INTEGRATION &amp; CLOUD DEVOPS
          </p>
          <div className="flex items-center gap-4">
            <span>{PROFILE_DATA.location.toUpperCase()}</span>
            <span className="text-white/20">|</span>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="group inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <GlassIcon name="console" className="w-3.5 h-3.5" />
              <span>TERMINAL [CTRL+K]</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

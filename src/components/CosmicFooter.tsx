import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassIcon } from './GlassIcon';
import { SpotlightCard } from './SpotlightCard';
import { PROFILE_DATA } from '../data/portfolioData';
import { saveInquiry } from '../firebase/firestore';

interface CosmicFooterProps {
  onCopyText: (value: string, label: string) => void;
  onOpenTerminal: () => void;
}

const ENGAGEMENT_SCOPES = [
  'System Integration',
  'Cloud & DevOps',
  'Full-Stack App',
  'General Inquiry',
];

export const CosmicFooter: React.FC<CosmicFooterProps> = ({
  onCopyText,
  onOpenTerminal,
}) => {
  const [selectedScope, setSelectedScope] = useState<string>('System Integration');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please complete all required specification fields.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const formattedMessage = `[${selectedScope.toUpperCase()}] ${message.trim()}`;
      const docId = await saveInquiry({
        name: name.trim(),
        email: email.trim(),
        message: formattedMessage.slice(0, 2000),
      });
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      setFeedback({
        type: 'success',
        text: `TRANSMISSION CONFIRMED // REF_ID: ${docId.slice(0, 8).toUpperCase()} — Brief logged for review.`,
      });
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg = err instanceof Error ? err.message : 'Transmission failed. Please verify connection.';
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
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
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

        {/* Vercel / SpaceX Blueprint Project Initiation & Client Dispatch Console */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-7 w-full max-w-2xl text-left"
        >
          <SpotlightCard className="p-0 overflow-hidden">
            {/* Console Top Telemetry Header Bar */}
            <div className="px-5 sm:px-6 py-3.5 bg-white/[0.02] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white">
                  PROJECT INITIATION // DIRECT BRIEF DISPATCH
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.18em] uppercase px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[#A1A1AA]">
                SLA // &lt; 12H RESPONSE
              </span>
            </div>

            <form onSubmit={handleSubmitInquiry}>
              {/* Interactive Domain Scope Selector Strip */}
              <div className="px-5 sm:px-6 py-3.5 border-b border-white/[0.07] bg-[#060609]/60">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#71717A] block mb-2">
                  01 // SELECT ENGAGEMENT ARCHITECTURE DOMAIN
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ENGAGEMENT_SCOPES.map((scope) => {
                    const active = selectedScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setSelectedScope(scope)}
                        className={`px-2.5 py-1.5 rounded text-[10px] font-mono tracking-wider uppercase transition-all border text-center truncate ${
                          active
                            ? 'bg-white text-[#050507] border-white font-medium shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                            : 'bg-white/[0.02] text-[#A1A1AA] border-white/[0.08] hover:border-white/[0.24] hover:text-white'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seamless 1px Hairline-Divided Input Matrix (Vercel Enterprise Style) */}
              <div className="divide-y divide-white/[0.07]">
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
                  {/* Cell 1: Client Identity */}
                  <div className="px-5 sm:px-6 py-3.5 bg-transparent focus-within:bg-white/[0.02] transition-colors">
                    <label
                      htmlFor="inquiry-name"
                      className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#71717A] mb-1.5"
                    >
                      <span>02 // CLIENT OR ORGANIZATION</span>
                      <span className="text-white/40">REQ</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name or company..."
                      className="w-full bg-transparent text-xs sm:text-[13px] font-sans font-light text-white placeholder-[#52525B] focus:outline-none"
                    />
                  </div>

                  {/* Cell 2: Return Endpoint */}
                  <div className="px-5 sm:px-6 py-3.5 bg-transparent focus-within:bg-white/[0.02] transition-colors">
                    <label
                      htmlFor="inquiry-email"
                      className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#71717A] mb-1.5"
                    >
                      <span>03 // RETURN ENDPOINT (EMAIL)</span>
                      <span className="text-white/40">REQ</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@organization.com"
                      className="w-full bg-transparent text-xs sm:text-[13px] font-sans font-light text-white placeholder-[#52525B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Cell 3: System Brief & Requirements */}
                <div className="px-5 sm:px-6 py-4 bg-transparent focus-within:bg-white/[0.02] transition-colors">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#71717A] mb-1.5">
                    <label htmlFor="inquiry-message">
                      04 // SYSTEM REQUIREMENTS &amp; PROJECT SPECIFICATION
                    </label>
                    <span className="text-[#52525B]">{message.length}/2000</span>
                  </div>
                  <textarea
                    id="inquiry-message"
                    required
                    rows={3}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Outline your infrastructure topology, cloud deployment goals, or full-stack application scope..."
                    className="w-full bg-transparent text-xs sm:text-[13px] font-sans font-light text-white placeholder-[#52525B] focus:outline-none resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Status Feedback Banner */}
              {feedback && (
                <div
                  className={`px-5 sm:px-6 py-2.5 border-t font-mono text-[10px] flex items-center gap-2 ${
                    feedback.type === 'success'
                      ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/30'
                      : 'text-red-400 bg-red-950/20 border-red-500/30'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" />
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* Console Bottom Action Bar */}
              <div className="px-5 sm:px-6 py-3.5 bg-white/[0.015] border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[9.5px] text-[#71717A] tracking-wider uppercase">
                  <GlassIcon name="security-checked" className="w-3.5 h-3.5 text-white/75" />
                  <span>ENCRYPTED CLOUD UPLINK // VERIFIED SCHEMA</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-md bg-white text-[#050507] hover:bg-white/90 disabled:opacity-50 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-all shadow-[0_0_25px_rgba(255,255,255,0.18)]"
                >
                  <span>{isSubmitting ? 'TRANSMITTING...' : 'DISPATCH PROJECT BRIEF'}</span>
                  <GlassIcon
                    name="arrow-right"
                    className="w-3.5 h-3.5 text-[#050507] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </form>
          </SpotlightCard>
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

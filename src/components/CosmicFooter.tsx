import React, { useState, useEffect } from 'react';
import { GlassIcon } from './GlassIcon';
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
  const [clockText, setClockText] = useState<string>('16:00 UTC+6');
  const [feedback, setFeedback] = useState<{
    type: 'saved' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        const offsetMins = -now.getTimezoneOffset();
        const sign = offsetMins >= 0 ? '+' : '-';
        const hrs = Math.floor(Math.abs(offsetMins) / 60);
        const mins = Math.abs(offsetMins) % 60;
        const tz =
          mins > 0
            ? `UTC${sign}${hrs}:${mins.toString().padStart(2, '0')}`
            : `UTC${sign}${hrs}`;
        setClockText(`${timeStr} ${tz}`);
      } catch {
        setClockText('UTC+6');
      }
    };
    tick();
    const timer = window.setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Complete your name, email, and project brief before sending.',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const formattedMessage = `[${selectedScope}] ${message.trim()}`;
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
        type: 'saved',
        text: `Inquiry recorded in Firestore (reference ${docId.slice(0, 8)}).`,
      });
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach Firestore. Email or message directly instead.';
      setFeedback({
        type: 'error',
        text: `Nothing was sent: ${msg} Reach out directly via email or WhatsApp.`,
      });
    }
  };

  return (
    <footer
      id="contact"
      className="section-band-s bg-paper border-t border-rule"
    >
      <div className="container">
        {/* Top 12-column Direct Contact & Project Brief Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 columns: Plain direct phone, email, GitHub & LinkedIn */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-4">
              <h2 className="text-ink">
                Hire Marzan for systems &amp; web
              </h2>
              <p className="lead text-ink-2">
                Available for system integration, cloud DevOps, and full-stack roles across Bangladesh and remote teams.
              </p>
            </div>

            <div className="divide-y divide-rule border-t border-b border-rule">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={PROFILE_DATA.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v-link flex items-center gap-3 min-w-0 py-1"
                >
                  <GlassIcon name="whatsapp" className="w-4 h-4 text-accent" />
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-muted">WhatsApp and phone</span>
                    <span className="num text-base text-ink font-normal break-all">
                      {PROFILE_DATA.phone}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopyText(PROFILE_DATA.phone, 'WhatsApp / Phone')}
                  title="Copy phone number"
                  className="v-btn v-btn--line v-btn--compact shrink-0 self-start sm:self-center"
                >
                  <GlassIcon name="copy" className="w-4 h-4 text-muted" />
                  <span>Copy</span>
                </button>
              </div>

              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="v-link flex items-center gap-3 min-w-0 py-1"
                >
                  <GlassIcon name="new-post" className="w-4 h-4 text-accent" />
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-muted">Direct email</span>
                    <span className="text-base text-ink font-normal break-all">
                      {PROFILE_DATA.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
                  title="Copy email address"
                  className="v-btn v-btn--line v-btn--compact shrink-0 self-start sm:self-center"
                >
                  <GlassIcon name="copy" className="w-4 h-4 text-muted" />
                  <span>Copy</span>
                </button>
              </div>

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link py-4 flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <GlassIcon name="github" className="w-4 h-4 text-muted" />
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-muted">GitHub</span>
                    <span className="text-base text-ink font-normal break-all">
                      github.com/johnsmith68268-prog
                    </span>
                  </span>
                </span>
                <GlassIcon name="external-link" className="w-4 h-4 text-muted" />
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link py-4 flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <GlassIcon name="linkedin" className="w-4 h-4 text-muted" />
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm text-muted">LinkedIn</span>
                    <span className="text-base text-ink font-normal break-all">
                      md-abdullah-al-marjan
                    </span>
                  </span>
                </span>
                <GlassIcon name="external-link" className="w-4 h-4 text-muted" />
              </a>
            </div>
          </div>

          {/* Right 7 columns: Direct Project Inquiry Form (elevated paper-2 well on paper ground) */}
          <div className="lg:col-span-7 ticks p-6 sm:p-8 bg-paper-2">
            <form onSubmit={handleSubmitInquiry} className="space-y-6">
              <div>
                <h3 className="text-ink mb-2">Send a project inquiry</h3>
                <p className="text-sm text-muted">
                  Choose a domain and share your scope. Direct replies go to your email.
                </p>
              </div>

              <fieldset className="border-0 p-0 m-0">
                <legend className="text-sm text-ink-2 mb-3">
                  Engagement domain
                </legend>
                <div className="flex flex-wrap gap-2">
                  {ENGAGEMENT_SCOPES.map((scope) => {
                    const active = selectedScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setSelectedScope(scope)}
                        aria-pressed={active}
                        className={`v-chip ${active ? 'v-chip--active' : ''}`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm text-ink-2 font-normal"
                  >
                    Name or organization (required)
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="v-input"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm text-ink-2 font-normal"
                  >
                    Email address (required)
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="v-input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <label
                    htmlFor="inquiry-message"
                    className="text-ink-2 font-normal"
                  >
                    Project requirements (required)
                  </label>
                  <span className="num text-muted">{message.length}/2000</span>
                </div>
                <textarea
                  id="inquiry-message"
                  required
                  aria-required="true"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your infrastructure, cloud deployment, or application goals"
                  className="v-input v-textarea"
                />
              </div>

              <p
                role="status"
                aria-live="polite"
                className={`min-h-[1.5em] text-sm m-0 ${
                  feedback?.type === 'error'
                    ? 'text-error'
                    : feedback?.type === 'saved'
                    ? 'text-success'
                    : 'text-muted'
                }`}
              >
                {feedback
                  ? feedback.text
                  : 'Submitted inquiries log to Firestore when configured.'}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-rule">
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <GlassIcon name="security-checked" className="w-4 h-4 text-accent" />
                  <span>Validated Firestore schema</span>
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="v-btn v-btn--line"
                >
                  <span>{isSubmitting ? 'Sending inquiry…' : 'Send inquiry'}</span>
                  <GlassIcon name="arrow-right" className="w-4 h-4 text-ink" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Letter Close Footer */}
        <div className="mt-16 pt-8 border-t border-rule flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-muted">
          <div className="space-y-1">
            <p className="text-ink font-normal">
              Written and engineered by Md Abdullah Al Marzan.
            </p>
            <p>
              © 2026 Md Abdullah Al Marzan, {PROFILE_DATA.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <span className="num text-ink-2">{clockText}</span>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="v-link inline-flex items-center gap-2 min-h-[44px] bg-transparent border-0 cursor-pointer whitespace-nowrap"
            >
              <GlassIcon name="console" className="w-4 h-4 text-muted" />
              <span>Terminal (Ctrl&nbsp;K)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

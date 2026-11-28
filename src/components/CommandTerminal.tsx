import React, { useState, useEffect, useRef } from 'react';
import { X, CornerDownLeft } from 'lucide-react';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA, SELECTED_PROJECTS, EXPERTISE_PILLARS } from '../data/portfolioData';

interface CommandTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyText: (value: string, label: string) => void;
}

interface HistoryLine {
  id: number;
  command?: string;
  output: React.ReactNode;
}

const QUICK_COMMANDS = [
  'whoami',
  'skills',
  'projects',
  'ping marzan',
  'contact',
  'clear',
];

export const CommandTerminal: React.FC<CommandTerminalProps> = ({
  isOpen,
  onClose,
  onCopyText,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryLine[]>([
    {
      id: 1,
      output: (
        <div className="text-ink-2 space-y-1">
          <p className="text-ink">
            Marzan System Shell v2.6.0, Khulna Node (UTC+6)
          </p>
          <p>
            Type <span className="text-accent">help</span> or choose a preset command below.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let response: React.ReactNode;

    switch (cmd) {
      case 'help':
        response = (
          <div className="space-y-1 text-ink-2">
            <p className="text-ink">Available commands:</p>
            <p>whoami: display engineer profile and location</p>
            <p>skills: list the three core engineering pillars</p>
            <p>projects: inspect the four system architectures</p>
            <p>ping marzan: check Khulna node readiness</p>
            <p>contact: show WhatsApp, email, GitHub, and LinkedIn</p>
            <p>clear: clear terminal buffer</p>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="space-y-1.5 text-ink-2">
            <p className="text-ink">{PROFILE_DATA.fullName}</p>
            <p>{PROFILE_DATA.headline}</p>
            <p className="text-muted">{PROFILE_DATA.location}</p>
            <p className="pt-1">{PROFILE_DATA.officialBio}</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-ink-2">
            {EXPERTISE_PILLARS.map((p) => (
              <div key={p.id}>
                <span className="text-ink">{p.title}:</span>{' '}
                <span>{p.items.map((i) => i.name).join(', ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-1.5 text-ink-2">
            {SELECTED_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <span className="text-ink">{proj.title}:</span>{' '}
                <span className="text-muted">{proj.technologies.join(', ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'ping marzan':
        response = (
          <div className="space-y-1 text-ink-2">
            <p>PING marzan-khulna-node (22.65° N, 89.78° E): 56 data bytes</p>
            <p className="text-ink">64 bytes from marzan-node: icmp_seq=0 ttl=64 time=11.4 ms, online</p>
            <p className="text-ink">64 bytes from marzan-node: icmp_seq=1 ttl=64 time=10.8 ms, nominal</p>
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="space-y-1.5 text-ink-2">
            <p>
              Email:{' '}
              <button
                type="button"
                onClick={() => onCopyText(PROFILE_DATA.email, 'Email')}
                className="text-ink underline hover:text-accent bg-transparent border-0 cursor-pointer p-0"
              >
                {PROFILE_DATA.email} (click to copy)
              </button>
            </p>
            <p>
              WhatsApp:{' '}
              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline hover:text-accent"
              >
                {PROFILE_DATA.phone}
              </a>
            </p>
            <p>
              GitHub:{' '}
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline hover:text-accent"
              >
                {PROFILE_DATA.githubUrl}
              </a>
            </p>
          </div>
        );
        break;

      default:
        response = (
          <p className="text-ink-2">
            Command not recognized: <span className="text-ink">{rawCmd}</span>. Type{' '}
            <span className="text-accent">help</span> for available commands.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now(),
        command: rawCmd,
        output: response,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive system terminal"
      onClick={onClose}
      className="fixed inset-0 z-modal bg-paper/90 grid place-items-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-card bg-paper-2 border border-rule-2 overflow-hidden font-mono text-sm"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-paper border-b border-rule">
          <div className="flex items-center gap-2 text-ink">
            <GlassIcon name="console" className="w-4 h-4 text-accent" />
            <span>marzan@khulna-node:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="inline-flex items-center justify-center w-11 h-11 rounded-pill text-ink-2 hover:text-ink hover:bg-paper-3 transition-colors cursor-pointer border-0 bg-transparent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-paper-2 border-b border-rule flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted inline-flex items-center gap-1.5 mr-1">
            <GlassIcon name="processor" className="w-4 h-4 text-muted" />
            <span>Run:</span>
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="min-h-[36px] px-3 py-1 rounded-pill bg-paper-3 text-xs text-ink-2 hover:text-ink transition-colors cursor-pointer border-0"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="p-4 h-72 overflow-y-auto space-y-4 bg-paper"
        >
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1.5 leading-relaxed">
              {entry.command && (
                <div className="flex items-center gap-2 text-ink">
                  <span className="text-accent">marzan@sys:~$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div className="pl-3 border-l border-rule">{entry.output}</div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 bg-paper-2 border-t border-rule"
        >
          <label htmlFor="terminal-command-input" className="text-muted shrink-0">
            marzan@sys:~$
          </label>
          <input
            id="terminal-command-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="whoami, skills, projects, ping marzan"
            className="w-full bg-transparent text-ink placeholder:text-muted min-h-[44px] px-2 rounded-card"
          />
          <button
            type="submit"
            aria-label="Run command"
            className="inline-flex items-center justify-center w-11 h-11 rounded-pill bg-paper-3 text-ink hover:bg-paper transition-colors cursor-pointer shrink-0 border-0"
            title="Run command"
          >
            <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};

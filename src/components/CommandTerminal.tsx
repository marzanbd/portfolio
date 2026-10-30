import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
        <div className="text-[#A1A1AA] space-y-1">
          <p className="text-white">
            MARZAN SYSTEM SHELL v2.6.0 — KHULNA NODE [UTC+6]
          </p>
          <p>
            Type <span className="text-white">help</span> or click a preset command below to inspect system architecture.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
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
          <div className="space-y-1 text-[#A1A1AA]">
            <p className="text-white">AVAILABLE TELEMETRY COMMANDS:</p>
            <p>  whoami        — Display engineer profile &amp; location</p>
            <p>  skills        — List the 3 Core Engineering Pillars</p>
            <p>  projects      — Inspect the 4 Directed Architecture Projects</p>
            <p>  ping marzan   — Test node latency &amp; operational readiness</p>
            <p>  contact       — Show direct WhatsApp, Email, GitHub &amp; LinkedIn</p>
            <p>  clear         — Clear terminal buffer</p>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="space-y-1 text-[#A1A1AA]">
            <p className="text-white font-medium">{PROFILE_DATA.fullName}</p>
            <p>{PROFILE_DATA.headline}</p>
            <p className="text-xs text-[#71717A]">{PROFILE_DATA.coordinates}</p>
            <p className="pt-1">{PROFILE_DATA.officialBio}</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-[#A1A1AA]">
            {EXPERTISE_PILLARS.map((p) => (
              <div key={p.id}>
                <span className="text-white">[{p.number}] {p.title}:</span>{' '}
                <span>{p.items.map((i) => i.name).join(' • ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-1.5 text-[#A1A1AA]">
            {SELECTED_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <span className="text-white">{proj.index} [{proj.category}]:</span>{' '}
                <span>{proj.title}</span>{' '}
                <span className="text-[#71717A]">({proj.technologies.join(', ')})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'ping marzan':
        response = (
          <div className="space-y-1 text-[#A1A1AA]">
            <p>PING marzan-khulna-node (22.65° N, 89.78° E): 56 data bytes</p>
            <p className="text-white">64 bytes from marzan-node: icmp_seq=0 ttl=64 time=11.4 ms — STATUS: ONLINE</p>
            <p className="text-white">64 bytes from marzan-node: icmp_seq=1 ttl=64 time=10.8 ms — ALL SYSTEMS NOMINAL</p>
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="space-y-1.5 text-[#A1A1AA]">
            <p>
              • Email:{' '}
              <button
                type="button"
                onClick={() => onCopyText(PROFILE_DATA.email, 'Email')}
                className="text-white underline hover:opacity-80"
              >
                {PROFILE_DATA.email} (Click to copy)
              </button>
            </p>
            <p>
              • WhatsApp:{' '}
              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:opacity-80"
              >
                {PROFILE_DATA.phone}
              </a>
            </p>
            <p>
              • GitHub:{' '}
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:opacity-80"
              >
                {PROFILE_DATA.githubUrl}
              </a>
            </p>
          </div>
        );
        break;

      default:
        response = (
          <p className="text-[#A1A1AA]">
            Command not recognized: <span className="text-white">{rawCmd}</span>. Type{' '}
            <span className="text-white">help</span> for available commands.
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-lg bg-[#09090D] border border-white/[0.18] shadow-[0_0_90px_rgba(0,0,0,0.95)] overflow-hidden font-mono text-xs"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#050507] border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <GlassIcon name="console" className="w-4 h-4 text-white/90" />
                <span className="text-white/90 tracking-wider uppercase text-[11px]">
                  root@marzan-node:~ // INTERACTIVE TELEMETRY SHELL
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded text-[#A1A1AA] hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2.5 bg-[#0B0B0E] border-b border-white/[0.06] flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-[#71717A] mr-1 flex items-center gap-1.5 uppercase tracking-wider">
                <GlassIcon name="processor" className="w-3.5 h-3.5 text-white/75" />
                <span>EXEC:</span>
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.12] border border-white/[0.08] text-[11px] text-[#A1A1AA] hover:text-white transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output Log */}
            <div
              ref={scrollRef}
              className="p-4 h-72 overflow-y-auto space-y-4 bg-[#07070A]"
            >
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1.5 leading-relaxed">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-white">
                      <span className="text-[#71717A]">marzan@sys:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div className="pl-3 border-l border-white/[0.1]">
                    {entry.output}
                  </div>
                </div>
              ))}
            </div>

            {/* Command Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-[#0B0B0E] border-t border-white/[0.08]"
            >
              <span className="text-[#A1A1AA] shrink-0">marzan@sys:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g., whoami, skills, projects, ping marzan)..."
                className="w-full bg-transparent text-white placeholder-[#52525B] focus:outline-none"
              />
              <button
                type="submit"
                className="p-1.5 rounded bg-white/[0.06] hover:bg-white/[0.15] text-white"
                title="Run Command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

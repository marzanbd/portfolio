import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { GlassIcon } from './GlassIcon';

interface NavbarProps {
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { index: '01', label: 'Portrait', href: '#portrait' },
  { index: '02', label: 'Identity', href: '#identity' },
  { index: '03', label: 'Expertise', href: '#expertise' },
  { index: '04', label: 'Experience', href: '#experience' },
  { index: '05', label: 'Projects', href: '#projects' },
  { index: '06', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-3.5 sm:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`relative w-full max-w-6xl rounded-lg transition-all duration-500 px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 border overflow-hidden ${
          scrolled
            ? 'bg-[#07070A]/90 backdrop-blur-2xl border-white/[0.15] shadow-[0_12px_45px_rgba(0,0,0,0.85)]'
            : 'bg-[#09090D]/80 backdrop-blur-xl border-white/[0.09]'
        }`}
      >
        {/* Top Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Left: Clean Brand Identity */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-mono text-xs sm:text-sm tracking-[0.22em] text-white hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="font-medium">MARZAN</span>
        </a>

        {/* Center: Navigation Links (Fits comfortably inside max-w-6xl with 300px+ spare space) */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-2.5 xl:px-3 py-1.5 text-[11px] font-mono tracking-[0.13em] uppercase text-[#A1A1AA] hover:text-white transition-colors rounded hover:bg-white/[0.04]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: Terminal Launcher & Uplink Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open System Terminal (Ctrl + K)"
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] hover:border-white/[0.26] text-[11px] font-mono font-light text-[#A1A1AA] hover:text-white transition-all whitespace-nowrap"
          >
            <GlassIcon name="console" className="w-3.5 h-3.5 text-white/85" />
            <span className="hidden sm:inline tracking-wider">CMD</span>
            <kbd className="hidden xl:inline-block text-[9px] text-[#71717A] bg-black/60 px-1.5 py-0.5 rounded border border-white/[0.07]">
              Ctrl+K
            </kbd>
          </button>

          <a
            href="#contact"
            className="group relative inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-md bg-white text-[#050507] hover:bg-white/90 text-[10.5px] sm:text-[11px] font-mono font-medium tracking-[0.12em] uppercase transition-all duration-300 whitespace-nowrap"
          >
            <span>Uplink</span>
            <GlassIcon name="external-link" className="w-3.5 h-3.5 text-[#050507]" />
          </a>

          {/* Mobile & Tablet Hamburger (< 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-1.5 rounded-md border border-white/10 text-[#A1A1AA] hover:text-white shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-16 inset-x-3 sm:inset-x-6 rounded-lg bg-[#09090D]/95 backdrop-blur-2xl border border-white/[0.14] p-3 flex flex-col gap-1 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] hover:text-white hover:bg-white/[0.05] transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-[10px] text-[#52525B]">[{item.index}]</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

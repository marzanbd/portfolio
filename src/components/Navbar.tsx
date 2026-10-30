import React, { useState, useEffect } from 'react';
import { Terminal, ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { label: 'Identity', href: '#identity' },
  { label: 'Portrait', href: '#portrait' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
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
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary Navigation"
        className={`w-full max-w-5xl rounded-full transition-all duration-500 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border ${
          scrolled
            ? 'bg-[#08080B]/85 backdrop-blur-2xl border-white/[0.14] shadow-[0_10px_40px_rgba(0,0,0,0.75)]'
            : 'bg-[#0B0B0E]/65 backdrop-blur-xl border-white/[0.08]'
        }`}
      >
        {/* Left: Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-display font-light tracking-[0.22em] text-sm sm:text-base text-white hover:opacity-90 transition-opacity"
        >
          <span>MARZAN</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
        </a>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-xs font-light tracking-wider uppercase text-[#A1A1AA] hover:text-white transition-colors rounded-full hover:bg-white/[0.04]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: Terminal Launcher & Connect Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open System Terminal (Ctrl + K)"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] hover:border-white/[0.28] text-[11px] font-mono font-light text-[#A1A1AA] hover:text-white transition-all"
          >
            <Terminal className="w-3.5 h-3.5 text-white/80" />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="hidden lg:inline-block text-[10px] text-[#52525B] bg-black/50 px-1.5 py-0.5 rounded border border-white/[0.06]">
              Ctrl+K
            </kbd>
          </button>

          <a
            href="#contact"
            className="group relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/[0.07] hover:bg-white text-white hover:text-[#050507] border border-white/[0.16] hover:border-white text-xs font-light tracking-wider uppercase transition-all duration-300"
          >
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 rounded-full border border-white/10 text-[#A1A1AA] hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 inset-x-4 rounded-2xl bg-[#0B0B0E]/95 backdrop-blur-2xl border border-white/[0.12] p-4 flex flex-col gap-2 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-widest text-[#A1A1AA] hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};


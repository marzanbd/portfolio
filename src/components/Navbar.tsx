import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GlassIcon } from './GlassIcon';

interface NavbarProps {
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { label: 'Profile', href: '#portrait' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#identity' },
  { label: 'Capabilities', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-sticky-nav v-nav-bar border-b border-rule">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav
        aria-label="Primary Navigation"
        className="container h-[72px] flex items-center justify-between gap-4"
      >
        <a
          href="#hero"
          aria-label="Md Abdullah Al Marzan, home"
          className="v-wordmark text-ink text-xl whitespace-nowrap shrink-0 no-underline"
        >
          Marzan
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="v-link text-sm font-normal whitespace-nowrap py-2"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open System Terminal (Ctrl K)"
            className="v-btn v-btn--line v-btn--compact whitespace-nowrap"
          >
            <GlassIcon name="console" className="w-4 h-4 text-muted" />
            <span>Commands</span>
            <kbd className="hidden xl:inline-flex items-center text-xs text-muted bg-paper-2 border border-rule rounded-card px-1.5 py-0.5 font-body num">
              Ctrl&nbsp;K
            </kbd>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex v-btn v-btn--line v-btn--compact whitespace-nowrap"
          >
            <span>Contact</span>
            <GlassIcon name="external-link" className="w-4 h-4 text-muted" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-card border border-rule-2 text-ink hover:bg-paper-2 active:translate-y-px transition-colors shrink-0"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-rule bg-paper-2">
          <div className="container py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-card text-base text-ink-2 hover:text-ink hover:bg-paper-3 transition-colors whitespace-nowrap no-underline"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-3 rounded-card text-base text-ink hover:bg-paper-3 transition-colors whitespace-nowrap no-underline"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

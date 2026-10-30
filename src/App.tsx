import React, { useState, useEffect, useCallback } from 'react';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortraitSection } from './components/PortraitSection';
import { IdentityBento } from './components/IdentityBento';
import { ExpertisePillars } from './components/ExpertisePillars';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectsSection } from './components/ProjectsSection';
import { CosmicFooter } from './components/CosmicFooter';
import { CommandTerminal } from './components/CommandTerminal';
import { TelemetryHUD } from './components/TelemetryHUD';

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopyText = useCallback((value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setToastMessage(`${label} (${value})`);
    window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-white selection:bg-white selection:text-[#050507]">
      {/* Global Interactive Starfield & Shooting Star Canvas */}
      <StarfieldCanvas />

      {/* Subtle Vercel / xAI Structural Vertical Frame Lines (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1280px] border-x border-white/[0.04] z-0 hidden xl:block"
      />

      {/* [SECTION 01] Floating Tactical Glass Navbar */}
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Main Content Flow */}
      <main className="relative z-10">
        {/* [SECTION 02] Pure Cosmic Typography Hero (No Photo, No Resume Button) */}
        <HeroSection
          onOpenTerminal={() => setTerminalOpen(true)}
          onCopyText={handleCopyText}
        />

        {/* [SECTION 03] Progressive Top-Blur Portrait Reveal Section */}
        <PortraitSection />

        {/* [SECTION 04] Engineering Mindset, Education & Verified Certifications Bento */}
        <IdentityBento />

        {/* [SECTION 05] Core Expertise — The 3 Pillars with Constellation Lines */}
        <ExpertisePillars />

        {/* [SECTION 06] Professional Experience Timeline with Glowing Starlight Line */}
        <ExperienceTimeline />

        {/* [SECTION 07] Selected Projects with Directed Monochrome Architecture Diagrams */}
        <ProjectsSection />
      </main>

      {/* [SECTION 08] Animated Cosmic Footer & Direct Contact */}
      <CosmicFooter
        onCopyText={handleCopyText}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* [EXTRA 01] Interactive Command Terminal (Ctrl + K) */}
      <CommandTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onCopyText={handleCopyText}
      />

      {/* [EXTRA 02 & 03] Live Telemetry Bar & One-Click Copy Toast */}
      <TelemetryHUD toastMessage={toastMessage} />
    </div>
  );
};

export default App;

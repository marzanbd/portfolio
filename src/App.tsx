import React, { useState, useEffect, useCallback } from 'react';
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
  const [motionPaused, setMotionPaused] = useState(false);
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
    <div className="relative min-h-dvh bg-paper text-ink">
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      <main id="main" className="relative z-base">
        <HeroSection
          onOpenTerminal={() => setTerminalOpen(true)}
          onCopyText={handleCopyText}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />

        <PortraitSection />

        <ProjectsSection />

        <IdentityBento />

        <ExpertisePillars />

        <ExperienceTimeline />
      </main>

      <CosmicFooter
        onCopyText={handleCopyText}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <CommandTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onCopyText={handleCopyText}
      />

      <TelemetryHUD toastMessage={toastMessage} />
    </div>
  );
};

export default App;

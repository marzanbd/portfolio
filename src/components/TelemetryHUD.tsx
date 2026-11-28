import React from 'react';
import { GlassIcon } from './GlassIcon';

interface TelemetryHUDProps {
  toastMessage: string | null;
}

export const TelemetryHUD: React.FC<TelemetryHUDProps> = ({ toastMessage }) => {
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-toast flex items-center gap-2.5 px-4 py-3 rounded-card bg-paper-2 border border-rule-2 text-ink text-sm"
    >
      <GlassIcon name="checkmark" className="w-4 h-4 text-accent" />
      <span>Copied {toastMessage}</span>
    </div>
  );
};

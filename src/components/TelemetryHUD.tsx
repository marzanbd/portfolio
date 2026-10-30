import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassIcon } from './GlassIcon';

interface TelemetryHUDProps {
  toastMessage: string | null;
}

export const TelemetryHUD: React.FC<TelemetryHUDProps> = ({ toastMessage }) => {
  const [bdTime, setBdTime] = useState<string>('');
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setBdTime(`${formatter.format(new Date())} UTC+6`);
      } catch {
        setBdTime('UTC+6');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);

    const onMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <>
      {/* Bottom-Left Fixed Tactical Telemetry Bar */}
      <div className="hidden lg:flex fixed bottom-4 left-5 z-40 items-center gap-3 px-3.5 py-1.5 rounded-md bg-[#09090D]/90 backdrop-blur-md border border-white/[0.1] font-mono text-[10px] text-[#A1A1AA] pointer-events-none shadow-[0_8px_30px_rgba(0,0,0,0.8)]">
        <span className="inline-flex items-center gap-1.5 text-white">
          <GlassIcon name="activity" className="w-3.5 h-3.5 text-white animate-pulse" />
          <span>SYSTEMS: NOMINAL</span>
        </span>
        <span className="text-white/20">|</span>
        <span>KHULNA // {bdTime}</span>
        <span className="text-white/20">|</span>
        <span className="text-[#71717A]">
          XY: {coords.x.toString().padStart(4, '0')},{' '}
          {coords.y.toString().padStart(4, '0')}
        </span>
      </div>

      {/* Monochromatic Quick-Copy Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-white text-[#050507] shadow-[0_0_40px_rgba(255,255,255,0.35)] font-mono text-xs font-medium"
          >
            <GlassIcon name="checkmark" className="w-4 h-4 text-[#050507]" />
            <span>[COPIED] {toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

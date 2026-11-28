import React from 'react';
import { Github, Linkedin, MessageSquare, Mail } from 'lucide-react';

export type GlassIconName =
  | 'server'
  | 'cloud'
  | 'code'
  | 'layers'
  | 'graduation-cap'
  | 'certificate'
  | 'compass'
  | 'processor'
  | 'security-checked'
  | 'console'
  | 'briefcase'
  | 'calendar'
  | 'marker'
  | 'github'
  | 'linkedin'
  | 'whatsapp'
  | 'new-post'
  | 'copy'
  | 'checkmark'
  | 'external-link'
  | 'network'
  | 'database'
  | 'activity'
  | 'arrow-right';

interface GlassIconProps {
  name: GlassIconName;
  className?: string;
}

/**
 * Custom Precision CAD / Aerospace 1.5px Vector Icon System
 * Designed specifically for the Vercel / xAI / SpaceX monochrome blueprint aesthetic.
 * Preserves original GitHub, LinkedIn, WhatsApp, and Email icons.
 */
export const GlassIcon: React.FC<GlassIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  // Preserve original crisp icons for GitHub, LinkedIn, WhatsApp & Email
  if (name === 'github') {
    return <Github aria-hidden="true" className={`shrink-0 ${className}`} strokeWidth={1.75} />;
  }
  if (name === 'linkedin') {
    return <Linkedin aria-hidden="true" className={`shrink-0 ${className}`} strokeWidth={1.75} />;
  }
  if (name === 'whatsapp') {
    return <MessageSquare aria-hidden="true" className={`shrink-0 ${className}`} strokeWidth={1.75} />;
  }
  if (name === 'new-post') {
    return <Mail aria-hidden="true" className={`shrink-0 ${className}`} strokeWidth={1.75} />;
  }

  const baseClass = `shrink-0 ${className}`;

  switch (name) {
    case 'server':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
          <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
          <line x1="11" y1="7" x2="17" y2="7" strokeOpacity="0.45" />
          <line x1="11" y1="17" x2="17" y2="17" strokeOpacity="0.45" />
        </svg>
      );

    case 'cloud':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.3 8.5a4.5 4.5 0 0 1-.8 10.5Z" />
          <path d="M12 11v5" strokeOpacity="0.55" />
          <path d="m9.5 13.5 2.5-2.5 2.5 2.5" strokeOpacity="0.55" />
        </svg>
      );

    case 'code':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" strokeOpacity="0.45" />
        </svg>
      );

    case 'layers':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.29 7 12 12 20.71 7" strokeOpacity="0.6" />
          <line x1="12" y1="22.08" x2="12" y2="12" strokeOpacity="0.6" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'graduation-cap':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" strokeOpacity="0.6" />
        </svg>
      );

    case 'certificate':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="3" y="3" width="18" height="14" rx="1.5" />
          <path d="M8 7h8M8 11h4" strokeOpacity="0.45" />
          <circle cx="16" cy="15" r="3.5" fill="var(--color-paper)" />
          <path d="m14.2 18 1.8 4 1.8-4" />
        </svg>
      );

    case 'compass':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'processor':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="5" y="5" width="14" height="14" rx="1.5" />
          <rect x="9" y="9" width="6" height="6" rx="0.5" strokeOpacity="0.6" />
          <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" strokeOpacity="0.55" />
        </svg>
      );

    case 'security-checked':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case 'console':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="3" y="4" width="18" height="16" rx="2" strokeOpacity="0.45" />
          <polyline points="7.5 9.5 10.5 12 7.5 14.5" />
          <line x1="12.5" y1="14.5" x2="16.5" y2="14.5" />
        </svg>
      );

    case 'briefcase':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="3" y="7" width="18" height="13" rx="1.5" />
          <path d="M8 7V5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5v2" />
          <line x1="3" y1="12" x2="21" y2="12" strokeOpacity="0.4" />
        </svg>
      );

    case 'calendar':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="1.5" />
          <line x1="16" y1="2.5" x2="16" y2="6.5" />
          <line x1="8" y1="2.5" x2="8" y2="6.5" />
          <line x1="3" y1="9.5" x2="21" y2="9.5" strokeOpacity="0.45" />
          <rect x="7.5" y="13" width="2" height="2" fill="currentColor" stroke="none" />
          <rect x="11" y="13" width="2" height="2" fill="currentColor" stroke="none" opacity="0.45" />
          <rect x="14.5" y="13" width="2" height="2" fill="currentColor" stroke="none" opacity="0.45" />
        </svg>
      );

    case 'marker':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <path d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );

    case 'copy':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 3h9a1.5 1.5 0 0 1 1.5 1.5v1" strokeOpacity="0.55" />
        </svg>
      );

    case 'checkmark':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <circle cx="12" cy="12" r="9" strokeOpacity="0.45" />
          <polyline points="8.5 12.2 10.8 14.5 15.5 9.5" />
        </svg>
      );

    case 'external-link':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="8 7 17 7 17 16" />
        </svg>
      );

    case 'arrow-right':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <line x1="4" y1="12" x2="20" y2="12" />
          <polyline points="14 6 20 12 14 18" />
        </svg>
      );

    case 'network':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <rect x="9" y="3" width="6" height="5" rx="1" />
          <rect x="3" y="16" width="6" height="5" rx="1" />
          <rect x="15" y="16" width="6" height="5" rx="1" />
          <path d="M12 8v4m0 0H6v4m6-4h6v4" strokeOpacity="0.6" />
        </svg>
      );

    case 'database':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" strokeOpacity="0.5" />
        </svg>
      );

    case 'activity':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={baseClass}>
          <polyline points="22 12 18 12 15 20 9 4 6 12 2 12" />
        </svg>
      );
  }
};

import React from 'react';
import { Icon } from '@iconify/react';
import { Github, Linkedin, MessageSquare, Mail, Activity } from 'lucide-react';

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

const ICONIFY_SOLAR_MAP: Record<
  Exclude<GlassIconName, 'github' | 'linkedin' | 'whatsapp' | 'new-post' | 'activity'>,
  string
> = {
  server: 'solar:server-square-bold-duotone',
  cloud: 'solar:cloud-bolt-minimalistic-bold-duotone',
  code: 'solar:code-square-bold-duotone',
  layers: 'solar:layers-minimalistic-bold-duotone',
  'graduation-cap': 'solar:square-academic-cap-bold-duotone',
  certificate: 'solar:diploma-verified-bold-duotone',
  compass: 'solar:compass-big-bold-duotone',
  processor: 'solar:cpu-bolt-bold-duotone',
  'security-checked': 'solar:shield-check-bold-duotone',
  console: 'solar:programming-bold-duotone',
  briefcase: 'solar:case-round-minimalistic-bold-duotone',
  calendar: 'solar:calendar-mark-bold-duotone',
  marker: 'solar:map-point-wave-bold-duotone',
  copy: 'solar:copy-bold-duotone',
  checkmark: 'solar:check-circle-bold-duotone',
  'external-link': 'solar:arrow-right-up-linear',
  network: 'solar:structure-bold-duotone',
  database: 'solar:database-bold-duotone',
  'arrow-right': 'solar:arrow-right-linear',
};

interface GlassIconProps {
  name: GlassIconName;
  className?: string;
}

export const GlassIcon: React.FC<GlassIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  // Keep original crisp vector icons for GitHub, LinkedIn, WhatsApp, Email & Telemetry Activity
  if (name === 'github') {
    return <Github className={`shrink-0 ${className}`} />;
  }
  if (name === 'linkedin') {
    return <Linkedin className={`shrink-0 ${className}`} />;
  }
  if (name === 'whatsapp') {
    return <MessageSquare className={`shrink-0 ${className}`} />;
  }
  if (name === 'new-post') {
    return <Mail className={`shrink-0 ${className}`} />;
  }
  if (name === 'activity') {
    return <Activity className={`shrink-0 ${className}`} strokeWidth={2.2} />;
  }

  const iconifyId = ICONIFY_SOLAR_MAP[name];

  return (
    <Icon
      icon={iconifyId}
      className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
    />
  );
};


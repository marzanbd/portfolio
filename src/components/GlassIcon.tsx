import React from 'react';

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
  | 'activity';

interface GlassIconProps {
  name: GlassIconName;
  alt?: string;
  className?: string;
}

export const GlassIcon: React.FC<GlassIconProps> = ({
  name,
  alt = '',
  className = 'w-5 h-5',
}) => {
  return (
    <img
      src={`/icons/${name}-lg.png`}
      alt={alt}
      loading="lazy"
      draggable={false}
      className={`select-none object-contain transition-transform duration-300 group-hover:scale-105 ${className}`}
    />
  );
};

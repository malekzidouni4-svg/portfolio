import { useState } from 'react';
import { Globe } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackVariant?: 'cosmic' | 'earth' | 'project';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackVariant = 'project',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (fallbackVariant === 'cosmic') {
      return (
        <div
          aria-hidden="true"
          className={`${className} bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.45)_0%,rgba(56,189,248,0.18)_32%,rgba(11,9,20,0)_70%)]`}
        />
      );
    }

    if (fallbackVariant === 'earth') {
      return (
        <div
          aria-hidden="true"
          className={`${className} bg-[radial-gradient(ellipse_at_bottom_right,rgba(56,189,248,0.35)_0%,rgba(124,58,237,0.2)_40%,rgba(20,17,34,0.95)_85%)]`}
        />
      );
    }

    return (
      <div
        className={`${className} bg-gradient-to-br from-secondary-container via-surface-container-high to-surface-container-lowest flex items-center justify-center gap-2 text-primary/80`}
      >
        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-label text-xs truncate px-2">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

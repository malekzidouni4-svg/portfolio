import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FOCUS_AREAS, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface AboutCardProps {
  onLearnMore: () => void;
}

export function AboutCard({ onLearnMore }: AboutCardProps) {
  const [hoveredFocusId, setHoveredFocusId] = useState<string | null>(null);
  const hoveredFocus = FOCUS_AREAS.find((f) => f.id === hoveredFocusId);

  return (
    <article
      id="about"
      className="lg:col-span-3 relative overflow-hidden bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
    >
      <ResilientImage
        src={PROFILE.aboutEarthImage}
        alt="Planet Earth glowing horizon from orbit"
        fallbackVariant="earth"
        className="absolute inset-0 w-full h-full object-cover opacity-35 dark:opacity-50 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface-container/95 via-surface-container/85 to-background/90 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-3">
        <header className="flex items-center gap-2.5 h-8">
          <span className="w-1 h-5 rounded-full bg-primary-container" aria-hidden="true" />
          <h2 className="font-headline text-lg font-semibold text-on-surface">
            About Me
          </h2>
        </header>

        <p className="font-body text-sm leading-relaxed text-on-surface-variant">
          {PROFILE.aboutBio}
        </p>

        {/* Exact Stitch Focus Distribution Bar */}
        <div className="pt-2 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-xs text-on-surface-variant">
              Focus Split
            </span>
            <span className="font-label text-xs text-primary tabular-nums">
              55% / 25% / 20%
            </span>
          </div>

          <div
            className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden flex gap-0.5"
            role="group"
            aria-label="Development focus distribution"
          >
            {FOCUS_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                title={`${area.label} (${area.percent}%): ${area.description}`}
                onMouseEnter={() => setHoveredFocusId(area.id)}
                onMouseLeave={() => setHoveredFocusId(null)}
                onClick={() =>
                  setHoveredFocusId((prev) => (prev === area.id ? null : area.id))
                }
                style={{ width: `${area.percent}%` }}
                aria-label={`${area.label}: ${area.percent}%`}
                className={`h-full ${area.barClass} transition-opacity duration-150 cursor-pointer ${
                  hoveredFocusId && hoveredFocusId !== area.id
                    ? 'opacity-45'
                    : 'opacity-100'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between gap-2">
            {FOCUS_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() =>
                  setHoveredFocusId((prev) => (prev === area.id ? null : area.id))
                }
                className={`font-body text-xs transition-colors duration-150 cursor-pointer ${
                  hoveredFocusId === area.id
                    ? 'text-primary font-medium'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {area.label}
              </button>
            ))}
          </div>

          <p className="font-body text-[11px] leading-snug text-on-surface-variant min-h-[32px]">
            {hoveredFocus
              ? `${hoveredFocus.label} (${hoveredFocus.percent}%): ${hoveredFocus.description}`
              : 'Tap any segment to inspect my focus areas.'}
          </p>
        </div>
      </div>

      <div className="relative z-10">
        <button
          type="button"
          onClick={onLearnMore}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-body text-xs font-medium hover:border-primary transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

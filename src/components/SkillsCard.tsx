import { useState } from 'react';
import {
  Atom,
  Box,
  Braces,
  Database,
  FileCode2,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { LANGUAGE_RINGS, STACK_BARS, TECH_TILES } from '../data/portfolio';

const TILE_ICONS = {
  deployed_code: Atom,
  layers: Layers,
  data_object: Braces,
  javascript: FileCode2,
  terminal: Terminal,
  palette: Palette,
  animation: Sparkles,
  view_in_ar: Box,
  dns: Server,
  database: Database,
};

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function SkillsCard() {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  return (
    <article
      id="skills"
      className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
    >
      <header className="flex items-center justify-between gap-3 h-8">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-5 rounded-full bg-primary-container" aria-hidden="true" />
          <h2 className="font-headline text-lg font-semibold text-on-surface">
            My Skills
          </h2>
        </div>
        <span className="font-label text-xs text-primary whitespace-nowrap">
          Languages &amp; Stack
        </span>
      </header>

      {/* Language Percentage Rings */}
      <div className="grid grid-cols-4 gap-2.5">
        {LANGUAGE_RINGS.map((ring) => {
          const dashLength = (ring.percent / 100) * RING_CIRCUMFERENCE;
          const isSelected = selectedTitle === ring.name;
          return (
            <button
              key={ring.id}
              type="button"
              title={ring.detail}
              onClick={() =>
                setSelectedTitle((prev) => (prev === ring.name ? null : ring.name))
              }
              aria-pressed={isSelected}
              className={`bg-surface-container-low border rounded-lg p-2.5 flex flex-col items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isSelected
                  ? 'border-primary bg-surface-container-high'
                  : 'border-outline-variant hover:border-primary/60'
              }`}
            >
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="32"
                    cy="32"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    className="text-surface-container-highest"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${dashLength.toFixed(1)} ${RING_CIRCUMFERENCE.toFixed(2)}`}
                    className={ring.colorClass}
                  />
                </svg>
                <span className="font-label text-xs font-medium text-on-surface tabular-nums absolute">
                  {ring.percent}%
                </span>
              </div>
              <span className="font-label text-xs text-on-surface-variant">{ring.name}</span>
            </button>
          );
        })}
      </div>

      {/* Stack Proficiency Bars */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-3.5 flex flex-col gap-2.5">
        {STACK_BARS.map((bar) => (
          <div key={bar.id} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-xs text-on-surface">{bar.label}</span>
              <span className={`font-label text-xs tabular-nums ${bar.textClass}`}>
                {bar.percent}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className={`h-full rounded-full ${bar.barClass}`}
                style={{ width: `${bar.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 5x2 Technology Tiles */}
      <div className="grid grid-cols-5 gap-3">
        {TECH_TILES.map((tile) => {
          const Icon = TILE_ICONS[tile.icon];
          const isSelected = selectedTitle === tile.label;
          return (
            <button
              key={tile.id}
              type="button"
              title={tile.usage}
              onClick={() =>
                setSelectedTitle((prev) => (prev === tile.label ? null : tile.label))
              }
              aria-pressed={isSelected}
              className={`flex flex-col items-center justify-center gap-1.5 p-2 rounded-lg bg-surface-container-low border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isSelected
                  ? 'border-primary bg-surface-container-high'
                  : 'border-outline-variant hover:border-primary/60'
              }`}
            >
              <Icon className={`w-5 h-5 ${tile.colorClass}`} aria-hidden="true" />
              <span className="font-label text-[11px] leading-none text-on-surface whitespace-nowrap">
                {tile.label}
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
}

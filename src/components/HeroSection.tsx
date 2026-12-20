import {
  Briefcase,
  Download,
  GraduationCap,
  Rocket,
  Trophy,
} from 'lucide-react';
import { HERO_QUICK_FACTS, PROFILE } from '../data/portfolio';
import { HeroGalaxy3D } from './HeroGalaxy3D';

interface HeroSectionProps {
  isDark: boolean;
  onExploreWork: () => void;
  onOpenCv: () => void;
  cvDownloaded: boolean;
}

const FACT_ICONS = {
  school: GraduationCap,
  trophy: Trophy,
  history: Briefcase,
};

export function HeroSection({
  isDark,
  onExploreWork,
  onOpenCv,
  cvDownloaded,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest min-h-[380px] flex items-center"
    >
      {/* Clean local radial cosmic nebula glow behind the live 3D spiral galaxy */}
      <div
        aria-hidden="true"
        className="absolute left-[68%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] max-w-none pointer-events-none select-none bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.28)_0%,rgba(56,189,248,0.1)_32%,transparent_66%)]"
      />

      {/* Live 3D Three.js rotating spiral galaxy positioned in the exact Stitch hero coordinate */}
      <div
        aria-hidden="true"
        className="absolute left-[72%] lg:left-[68%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] sm:w-[760px] sm:h-[760px] lg:w-[860px] lg:h-[860px] pointer-events-none"
      >
        <HeroGalaxy3D isDark={isDark} />
      </div>

      {/* Measured left-to-right scrim preserving exact Stitch legibility and contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/88 to-transparent dark:via-background/85 pointer-events-none" />

      {/* Left-aligned content matching the Stitch Hero hierarchy */}
      <div className="relative z-10 p-8 lg:p-10 max-w-2xl flex flex-col items-start gap-5">
        <span
          role="status"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant text-on-surface"
        >
          <span className="w-2 h-2 rounded-full bg-available shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-medium tracking-wide">
            {PROFILE.availability}
          </span>
        </span>

        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl sm:text-[52px] font-bold leading-[1.12] tracking-[-1px] text-on-surface text-balance">
            Hello, I&apos;m <span className="text-primary">{PROFILE.name}</span>
          </h1>
          <p className="font-headline text-lg font-semibold text-secondary">
            {PROFILE.roleFull}
          </p>
          <p className="font-body text-base leading-relaxed text-on-surface-variant max-w-prose">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 py-1">
          {HERO_QUICK_FACTS.map((fact) => {
            const Icon = FACT_ICONS[fact.icon];
            return (
              <div key={fact.id} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-xs font-medium text-on-surface tabular-nums">
                    {fact.label}
                  </span>
                  <span className="font-body text-xs text-on-surface-variant">
                    {fact.sublabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Rocket className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Explore My Work</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-surface-container border border-outline-variant text-on-surface font-body text-sm font-medium hover:bg-surface-container-high hover:border-primary active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{cvDownloaded ? 'CV Ready' : 'Download CV'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

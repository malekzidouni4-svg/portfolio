import { Code2, GraduationCap, Users, Zap } from 'lucide-react';
import { STATS } from '../data/portfolio';

const STAT_ICONS = {
  code: Code2,
  groups: Users,
  school: GraduationCap,
  bolt: Zap,
};

export function StatsBar() {
  return (
    <section
      aria-label="Key Highlights"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-surface-container border border-outline-variant rounded-2xl p-5"
    >
      {STATS.map((stat) => {
        const Icon = STAT_ICONS[stat.icon];
        return (
          <div key={stat.id} className="flex items-center gap-3.5 px-2">
            <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-base sm:text-lg font-semibold text-on-surface tabular-nums leading-tight truncate">
                {stat.value}
              </span>
              <span className="font-body text-xs text-on-surface-variant truncate">
                {stat.label}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

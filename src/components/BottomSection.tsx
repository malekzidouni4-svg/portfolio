import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Mail,
  Star,
  Zap,
} from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';

interface BottomSectionProps {
  onOpenContact: () => void;
}

const EXP_ICONS = {
  school: GraduationCap,
  star: Star,
  bolt: Zap,
};

export function BottomSection({ onOpenContact }: BottomSectionProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <article
        id="experience"
        className="lg:col-span-8 bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-5"
      >
        <header className="flex items-center gap-2.5 h-8">
          <div className="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
          </div>
          <h2 className="font-headline text-lg font-semibold text-on-surface">
            Experience &amp; Education
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERIENCE_ITEMS.map((item) => {
            const Icon = EXP_ICONS[item.icon];
            return (
              <div key={item.id} className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-base font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </article>

      <article
        id="contact"
        className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-2xl p-6 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-0.5 min-w-0">
            <h2 className="font-headline text-lg font-semibold text-on-surface leading-tight">
              Let&apos;s Work Together
            </h2>
            <p className="font-body text-xs text-on-surface-variant">
              Have a project in mind? Let&apos;s talk!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-150 shrink-0 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Contact Me</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </article>
    </section>
  );
}

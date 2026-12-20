import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EXPERIENCE_ITEMS,
  generateResumeText,
  LANGUAGE_RINGS,
  PROFILE,
  PROJECTS,
  STACK_BARS,
} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  onDownloaded: () => void;
}

export function CvModal({ open, onClose, onDownloaded }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadFile = () => {
    const content = generateResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Zine-eddine-Zidouni-CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onDownloaded();
  };

  const handlePrintPdf = () => {
    onDownloaded();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-2xl bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-2xl my-auto flex flex-col max-h-[88vh]"
      >
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 shrink-0">
          <div className="flex flex-col gap-0.5">
            <h2
              id="cv-modal-title"
              className="font-headline text-lg font-semibold text-on-surface"
            >
              Curriculum Vitae
            </h2>
            <p className="font-body text-xs text-on-surface-variant">
              Preview, download as text, or print to PDF.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-body text-xs font-medium hover:border-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadFile}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-body text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id="cv-printable-area"
          className="p-6 overflow-y-auto flex flex-col gap-6 bg-surface-container-low/60"
        >
          <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
            <h3 className="font-display text-2xl font-bold text-on-surface">
              {PROFILE.name}
            </h3>
            <p className="font-headline text-sm font-medium text-primary">
              {PROFILE.roleFull}
            </p>
            <p className="font-label text-xs text-on-surface-variant">
              {PROFILE.location} · {PROFILE.availability}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-title text-sm font-semibold text-on-surface">
              Summary
            </h4>
            <p className="font-body text-xs leading-relaxed text-on-surface-variant">
              {PROFILE.aboutBio}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXPERIENCE_ITEMS.slice(0, 2).map((item) => (
              <div key={item.id} className="flex flex-col gap-1">
                <h4 className="font-title text-sm font-semibold text-on-surface">
                  {item.title}
                </h4>
                <p className="font-body text-xs font-medium text-primary">
                  {item.summary}
                </p>
                <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-title text-sm font-semibold text-on-surface">
              Technical Skills
            </h4>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">
              {LANGUAGE_RINGS.map((r) => `${r.name} (${r.percent}%)`).join(' · ')}
              {' · '}
              {STACK_BARS.map((b) => `${b.label} (${b.percent}%)`).join(' · ')}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="font-title text-sm font-semibold text-on-surface">
              Selected Projects
            </h4>
            <div className="flex flex-col gap-2.5">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-0.5 border-b border-outline-variant/50 pb-2 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-xs font-semibold text-on-surface">
                      {project.title}
                    </span>
                    <span className="font-label text-[11px] text-on-surface-variant tabular-nums">
                      {project.year}
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant">
                    {project.shortDescription} — {project.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

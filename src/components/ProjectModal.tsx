import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ExternalLink, Globe, Image as ImageIcon, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  open: boolean;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
  onClose: () => void;
}

const CATEGORIES: ProjectCategory[] = ['All', '3D & Creative', 'SaaS', 'Games', 'Web'];

export function ProjectModal({
  open,
  selectedProject,
  onSelectProject,
  onClose,
}: ProjectModalProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [previewMode, setPreviewMode] = useState<'screenshot' | 'live'>('screenshot');

  useEffect(() => {
    setPreviewMode('screenshot');
  }, [selectedProject?.id]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-4xl bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-2xl my-auto"
      >
        {selectedProject ? (
          <div className="flex flex-col">
            <div className="relative h-64 sm:h-[380px] bg-surface-container-lowest">
              {previewMode === 'live' ? (
                <iframe
                  src={selectedProject.url}
                  title={`${selectedProject.title} live website preview`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  className="w-full h-full border-0 bg-background"
                />
              ) : (
                <>
                  <ResilientImage
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    fallbackTitle={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-black/45 pointer-events-none" />
                </>
              )}

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 border border-outline-variant text-on-surface font-body text-xs font-medium hover:border-primary transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>All Demos</span>
                </button>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-background/90 border border-outline-variant">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('screenshot')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-medium transition-colors cursor-pointer ${
                        previewMode === 'screenshot'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" aria-hidden="true" />
                      <span>Screenshot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('live')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-medium transition-colors cursor-pointer ${
                        previewMode === 'live'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <Globe className="w-3 h-3" aria-hidden="true" />
                      <span>Live Preview</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project preview"
                    className="w-9 h-9 rounded-full bg-background/90 border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant font-label">
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-[260px]">
                      {selectedProject.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-on-surface"
                  >
                    {selectedProject.title}
                  </h2>
                </div>

                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline-variant">
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-sm font-semibold text-on-surface">
                    Key Highlights
                  </h3>
                  <ul className="flex flex-col gap-1.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-body text-xs text-on-surface-variant leading-relaxed"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-available shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-sm font-semibold text-on-surface">
                    Built With
                  </h3>
                  <p className="font-label text-xs text-primary leading-relaxed">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <h2
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-on-surface"
                >
                  Live Demos &amp; Projects
                </h2>
                <p className="font-body text-xs text-on-surface-variant">
                  Real screenshots from the live deployments. Select any card to inspect or open live preview.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close live demos gallery"
                className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant">
              {CATEGORIES.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    className={`px-3.5 py-1.5 rounded-lg font-body text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-on-primary-container'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-1">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group bg-surface-container-low border border-outline-variant hover:border-primary rounded-xl overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
                >
                  <div className="h-28 overflow-hidden bg-surface-container-lowest">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-[11px] text-on-surface-variant">
                        {project.category} · {project.year}
                      </span>
                      <h3 className="font-title text-sm font-semibold text-on-surface">
                        {project.title}
                      </h3>
                      <p className="font-body text-xs text-on-surface-variant">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between gap-2 border-t border-outline-variant/60">
                      <span className="font-label text-[11px] text-primary truncate">
                        {project.stack.slice(0, 2).join(', ')}
                      </span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Launch ${project.title}`}
                        className="text-on-surface-variant hover:text-primary shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

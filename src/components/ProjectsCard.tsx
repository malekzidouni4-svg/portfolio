import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsCardProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenGallery: () => void;
}

export function ProjectsCard({ onSelectProject, onOpenGallery }: ProjectsCardProps) {
  return (
    <article
      id="projects"
      className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
    >
      <header className="flex items-center justify-between gap-3 h-8">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-5 rounded-full bg-primary-container" aria-hidden="true" />
          <h2 className="font-headline text-lg font-semibold text-on-surface">
            Featured Projects
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenGallery}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-body text-xs font-medium hover:border-primary transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Live Demos</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </header>

      {/* Exact Stitch 3 + 2 symmetric row layout with equal row heights */}
      <div className="grid grid-cols-1 sm:grid-cols-6 sm:grid-rows-[1fr_1fr] gap-3 items-stretch flex-1">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            aria-label={`View details for ${project.title}`}
            className={`${project.colSpan} group h-full bg-surface-container-low border border-outline-variant hover:border-primary rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
          >
            <div className="relative w-full h-24 sm:h-[98px] overflow-hidden bg-surface-container-lowest shrink-0">
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-3 flex items-end justify-between gap-2 flex-1">
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-title text-sm font-semibold text-on-surface leading-snug truncate">
                  {project.title}
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-snug">
                  {project.shortDescription}
                </p>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} live demo`}
                title={`Open ${project.title}`}
                className="p-1 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors duration-150 shrink-0"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

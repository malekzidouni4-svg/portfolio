import { AtSign, Code2, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="w-full max-w-[1280px] mx-auto px-6 py-5 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
      <p className="font-body text-xs text-on-surface-variant text-center sm:text-left">
        © 2026 {PROFILE.name}. All rights reserved.
      </p>

      <p className="font-label text-xs text-on-surface-variant tracking-wide text-center">
        Dream • Code • Create
      </p>

      <div className="flex items-center justify-center sm:justify-end gap-2">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-150"
        >
          <Code2 className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-150"
        >
          <Globe className="w-4 h-4" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={onOpenContact}
          aria-label="Email contact"
          className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-150 cursor-pointer"
        >
          <AtSign className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

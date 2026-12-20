import { useState } from 'react';
import {
  Briefcase,
  Code2,
  FolderOpen,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface HeaderProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ICONS = {
  home: Home,
  about: User,
  skills: Code2,
  projects: FolderOpen,
  experience: Briefcase,
  contact: Mail,
};

export function Header({
  activeSection,
  isDark,
  onToggleTheme,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 border-b border-outline-variant/50">
      <div className="w-full max-w-[1280px] mx-auto px-6 py-3.5 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 shrink-0 justify-self-start group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
        >
          <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container transition-transform duration-150 group-hover:scale-105 shrink-0">
            <span className="font-display text-lg font-bold">{PROFILE.monogram}</span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-base font-semibold leading-tight text-on-surface whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="font-body text-xs text-on-surface-variant whitespace-nowrap">
              {PROFILE.roleShort}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center justify-center gap-1 p-1.5 rounded-full bg-surface-container border border-outline-variant justify-self-center"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-2 px-3.5 lg:px-4 h-9 rounded-full font-body text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 justify-self-end">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to cosmic dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to cosmic dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-primary hover:border-primary hover:bg-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isDark ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface hover:border-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface-container px-6 py-4 flex flex-col gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl font-body text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

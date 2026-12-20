import { useEffect, useState } from 'react';
import { AboutCard } from './components/AboutCard';
import { BottomSection } from './components/BottomSection';
import { ContactModal } from './components/ContactModal';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsCard } from './components/ProjectsCard';
import { SkillsCard } from './components/SkillsCard';
import { StatsBar } from './components/StatsBar';
import { NAV_ITEMS, type ProjectItem } from './data/portfolio';

const THEME_STORAGE_KEY = 'zidouni_portfolio_theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setGalleryOpen(true);
  };

  const handleOpenGallery = () => {
    setSelectedProject(null);
    setGalleryOpen(true);
  };

  const handleCloseGallery = () => {
    setGalleryOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main className="w-full max-w-[1280px] mx-auto px-6 py-5 pb-8 flex-1 flex flex-col gap-5">
        <HeroSection
          isDark={isDark}
          onExploreWork={() => handleNavigate('projects')}
          onOpenCv={() => setCvOpen(true)}
          cvDownloaded={cvDownloaded}
        />

        <StatsBar />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <AboutCard onLearnMore={() => handleNavigate('experience')} />
          <SkillsCard />
          <ProjectsCard
            onSelectProject={handleSelectProject}
            onOpenGallery={handleOpenGallery}
          />
        </section>

        <BottomSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <ProjectModal
        open={galleryOpen}
        selectedProject={selectedProject}
        onSelectProject={setSelectedProject}
        onClose={handleCloseGallery}
      />

      <CvModal
        open={cvOpen}
        onClose={() => setCvOpen(false)}
        onDownloaded={() => setCvDownloaded(true)}
      />
    </div>
  );
}

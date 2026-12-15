import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { UMER_FLAGSHIPS } from './data/umerData';
import { BlueprintCanvas } from './components/BlueprintCanvas';
import { Navbar } from './components/Navbar';
import { HeroCommand } from './components/HeroCommand';
import { FlagshipSystemsSection } from './components/FlagshipSystemsSection';
import { CommercialWebShowcase } from './components/CommercialWebShowcase';
import { SkillsAndExperience } from './components/SkillsAndExperience';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactAndFooter } from './components/ContactAndFooter';
import { LightboxModal } from './components/LightboxModal';

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const slug = getSlugFromPath(pathname);
  const activeProject = slug ? UMER_FLAGSHIPS.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Case Study · Umer Muhammad Shaikh`
      : 'Umer Muhammad Shaikh — Web & AI Engineer · Cloud Architect';
  }, [activeProject]);

  const navigateHome = useCallback((sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
      setPathname('/');
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openProject = useCallback((nextSlug: string) => {
    const nextPath = `/work/${nextSlug}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const inspectImage = useCallback((src: string, caption: string) => {
    setLightboxImage({ src, caption });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[#050914] text-[#EDF2FA]">
        <BlueprintCanvas />
        <Navbar isCaseStudy={Boolean(activeProject)} onNavigateHome={navigateHome} />

        <main>
          {activeProject ? (
            <CaseStudyPage
              project={activeProject}
              onBackHome={navigateHome}
              onOpenProject={openProject}
              onInspectImage={inspectImage}
            />
          ) : (
            <>
              <HeroCommand
                onExploreSystems={() => navigateHome('systems')}
                onExploreCommercial={() => navigateHome('commercial')}
              />
              <FlagshipSystemsSection
                onOpenProject={openProject}
                onInspectImage={inspectImage}
              />
              <CommercialWebShowcase onInspectImage={inspectImage} />
              <SkillsAndExperience />
            </>
          )}
          <ContactAndFooter />
        </main>

        <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
      </div>
    </MotionConfig>
  );
}

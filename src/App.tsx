import React, { useCallback, useEffect, useState } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { OrbitModeOverlay } from './components/OrbitModeOverlay';
import { ScrollPortraitCanvas } from './components/ScrollPortraitCanvas';
import { UnchartedUniverse } from './components/universe/UnchartedUniverse';
import { AboutSection } from './components/sections/AboutSection';
import { CommunitySection } from './components/sections/CommunitySection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { HeroSection } from './components/sections/HeroSection';
import { InterestsSection } from './components/sections/InterestsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ShayariSection } from './components/sections/ShayariSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ThePursuitExperience } from './components/worlds/ThePursuitExperience';
import { NAV_SECTIONS } from './data/portfolioData';
import { PURSUIT_WORLDS, WorldId } from './data/worldsData';
import { ConstellationObjectId, ExperienceMode } from './types/portfolio';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem('uncharted_intro_seen') !== '1';
    } catch {
      return true;
    }
  });
  const [mode, setMode] = useState<ExperienceMode>('explore');
  const [selectedNode, setSelectedNode] = useState<ConstellationObjectId | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.body.setAttribute('data-mode', mode);
    if (mode !== 'orbit') {
      setSelectedNode(null);
    }
  }, [mode]);

  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionIdOrHash: string) => {
    const cleanId = sectionIdOrHash.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleEnterWorld = useCallback((worldId: WorldId) => {
    const stage = document.getElementById('worlds');
    const world = PURSUIT_WORLDS.find((w) => w.id === worldId);
    if (!stage || !world) return;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    const targetY = stageTop + scrollable * world.progressCenter;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleFocusConstellation = useCallback((id: ConstellationObjectId) => {
    setMode('orbit');
    setSelectedNode(id);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setMode('explore');
    setSelectedNode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setShowIntro(true), 420);
  }, []);

  const handleFrameChange = useCallback((frame: number, progress: number) => {
    setCurrentFrame(frame);
    setScrollProgress(progress);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#08090B] text-[#F4F1EA]">
      <CustomCursor />

      {/* Cinematic Letterbox Bars (03 CINEMATIC mode) */}
      <div className="letterbox-bar top-0" aria-hidden="true" />
      <div className="letterbox-bar bottom-0" aria-hidden="true" />

      {/* Opening: Portrait -> Eye Transition -> TS Monogram */}
      <CinematicIntro
        visible={showIntro}
        onComplete={() => {
          setShowIntro(false);
          try {
            sessionStorage.setItem('uncharted_intro_seen', '1');
          } catch {
            // Ignore storage restriction
          }
        }}
      />

      {/* Layer 0: Persistent 180-Frame Monochrome Portrait Scroll Background */}
      <ScrollPortraitCanvas mode={mode} onFrameChange={handleFrameChange} />

      {/* Layer 1: THE UNCHARTED UNIVERSE — Personal 3D Constellation */}
      <UnchartedUniverse
        mode={mode}
        selectedId={selectedNode}
        onSelectObject={setSelectedNode}
      />

      {/* Top Scroll-Aware Navigation Bar & 3 Modes */}
      <Navigation
        activeSection={activeSection}
        mode={mode}
        onModeChange={setMode}
        onNavigate={handleNavigate}
        scrollProgress={scrollProgress}
      />

      {/* Interactive Orbit Mode HUD & Selected Object Inspector */}
      <OrbitModeOverlay
        mode={mode}
        selectedId={selectedNode}
        onSelect={setSelectedNode}
        onExitOrbit={() => {
          setSelectedNode(null);
          setMode('explore');
        }}
        onNavigateSection={handleNavigate}
      />

      {/* Continuously Evolving Universe */}
      <main
        className={`relative z-10 transition-all duration-700 ${
          mode === 'orbit'
            ? 'opacity-0 pointer-events-none scale-[0.98]'
            : mode === 'cinematic'
              ? 'opacity-85'
              : 'opacity-100'
        }`}
      >
        <HeroSection
          mode={mode}
          currentFrame={currentFrame}
          onEnterOrbit={() => setMode('orbit')}
          onToggleCinematic={() => setMode(mode === 'cinematic' ? 'explore' : 'cinematic')}
          onExploreWorlds={() => handleNavigate('worlds')}
          onDiscoverWork={() => handleNavigate('projects')}
          onContact={() => handleNavigate('contact')}
        />
        <ThePursuitExperience onSkipToCreation={() => handleNavigate('about')} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ProcessSection />
        <InterestsSection
          onFocusConstellation={handleFocusConstellation}
          onEnterWorld={handleEnterWorld}
        />
        <CommunitySection />
        <ShayariSection />
        <EducationSection />
        <ContactSection />
      </main>

      {mode !== 'orbit' && (
        <Footer onNavigate={handleNavigate} onReplayIntro={handleReplayIntro} />
      )}
    </div>
  );
};

export default App;

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ScrollCameraProvider } from './context/ScrollCameraContext';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { CinematicOverlay } from './components/CinematicOverlay';
import { HeroSection } from './components/HeroSection';
import { VelocityMarquee } from './components/VelocityMarquee';
import { ProfileSection } from './components/ProfileSection';
import { DataModelSystemSequence } from './components/DataModelSystemSequence';
import { AiIdentitySequence } from './components/AiIdentitySequence';
import { ProjectCaseStudies } from './components/ProjectCaseStudies';
import { SystemArchitecture } from './components/SystemArchitecture';
import { TechStackWall } from './components/TechStackWall';
import { MoreProjects } from './components/MoreProjects';
import { PhilosophySection } from './components/PhilosophySection';
import { JourneyTimeline } from './components/JourneyTimeline';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ContactSection } from './components/ContactSection';
import { FinalFrame } from './components/FinalFrame';

// The 3D scene is the heaviest part of the site, so it is downloaded separately.
const NeuralNetworkCanvas = lazy(() =>
  import('./components/NeuralNetworkCanvas').then((m) => ({ default: m.NeuralNetworkCanvas }))
);

export default function App() {
  const [activeSection, setActiveSection] = useState('hero-section');
  const [scrollAngle, setScrollAngle] = useState(0);
  const [isCinemaScope, setIsCinemaScope] = useState(false); // letterbox bars are opt-in: switched on, they cover the menu

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const newAngle = scrollY * 0.2;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollAngle(newAngle);

          const sectionIds = [
            'hero-section',
            'profile-about',
            'data-model-system',
            'ai-identity',
            'work-case-studies',
            'system-architecture',
            'tech-stack',
            'neural-core',
            'philosophy-section',
            'journey-timeline',
            'terminal-section',
            'contact-section',
          ];

          for (const id of sectionIds) {
            const element = document.getElementById(id);
            if (element) {
              const rect = element.getBoundingClientRect();
              if (rect.top <= 250 && rect.bottom >= 250) {
                setActiveSection(id);
                break;
              }
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenTerminal = () => {
    const terminalEl = document.getElementById('terminal-section');
    if (terminalEl) {
      terminalEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleCinemaScope = () => {
    setIsCinemaScope(!isCinemaScope);
  };

  return (
    <ScrollCameraProvider>
      <div
        className={`min-h-screen bg-[#050505] text-[#FFFFFF] relative overflow-x-hidden selection:bg-[#E50914] selection:text-white transition-all duration-700 ${
          isCinemaScope ? 'pt-10 sm:pt-14 pb-10 sm:pb-14' : ''
        }`}
      >
        {/* Custom Cinematic Cursor with Smooth Tracking */}
        <CustomCursor />

        {/* Global 35mm film grain noise overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 film-grain opacity-40" />

        {/* Clean Anamorphic Letterbox Bars & Telemetry */}
        <CinematicOverlay
          isCinemaScope={isCinemaScope}
          onToggleCinemaScope={handleToggleCinemaScope}
          scrollAngle={scrollAngle}
        />

        {/* Global Navigation Bar */}
        <Navigation onOpenTerminal={handleOpenTerminal} activeSection={activeSection} />

        {/* 
          CLEAN, INTUITIVE SCROLL CONTAINER:
          Clean, natural, buttery-smooth vertical scrolling without confusing container rotations!
        */}
        <main className="w-full flex flex-col">
          
          {/* 01. HERO — Stepped Cascade (KRITARTH -> PORTRAIT -> SAXENA) */}
          <div id="hero-section">
            <HeroSection scrollAngle={scrollAngle} />
          </div>

          {/* Velocity-Driven Marquee Conveyor Track 01 */}
          <VelocityMarquee
            theme="dark"
            items={[
              'MACHINE LEARNING',
              'ARTIFICIAL INTELLIGENCE',
              'COMPUTER VISION',
              'NLP & LLM PIPELINES',
              'RAG ARCHITECTURES',
              'MULTI-AGENT SYSTEMS',
              'GROUNDED AI APPLICATIONS',
              'CUDA ACCELERATION',
            ]}
          />

          {/* 02. PROFILE — Act I: The Engineer & 3D Radar Perception */}
          <div id="profile-about">
            <ProfileSection scrollAngle={scrollAngle} />
          </div>

          {/* 03. PASS-THROUGH SEQUENCE — DATA -> MODEL -> SYSTEM -> PRODUCT 3D Layer Zoom */}
          <div id="data-model-system">
            <DataModelSystemSequence />
          </div>

          {/* 04. AI IDENTITY SEQUENCE — Act II: 5 Character Arc Shifts */}
          <div id="ai-identity">
            <AiIdentitySequence scrollAngle={scrollAngle} />
          </div>

          {/* 05. SELECTED SYSTEMS — Act III: 5 Interactive Case Studies with 3D Stack */}
          <div id="work-case-studies">
            <ProjectCaseStudies scrollAngle={scrollAngle} />
          </div>

          <MoreProjects />

          {/* Velocity-Driven Marquee Conveyor Track 02 */}
          <VelocityMarquee
            theme="light"
            items={[
              'PRODUCTION-GRADE AI',
              'BUILT END TO END',
              'FIRST-PRINCIPLES COMPUTER SCIENCE',
              'DETERMINISTIC ARCHITECTURE',
              'AUTONOMOUS EDGE SYSTEMS',
            ]}
          />

          {/* 06. SYSTEMS ARCHITECTURE — Act IV: Core Architectural Decisions */}
          <div id="system-architecture">
            <SystemArchitecture scrollAngle={scrollAngle} />
          </div>

          {/* 07. TECHNOLOGY STACK — Typography Wall & Benchmarks */}
          <div id="tech-stack">
            <TechStackWall scrollAngle={scrollAngle} />
          </div>

          {/* 08. NEURAL CORE — 3D WebGL Three.js Particle Mesh */}
          <div id="neural-core">
            <Suspense fallback={<div className="min-h-screen" />}>
              <NeuralNetworkCanvas scrollAngle={scrollAngle} />
            </Suspense>
          </div>

          {/* 09. ENGINEERING PHILOSOPHY — Act V: Mathematical Axioms */}
          <div id="philosophy-section">
            <PhilosophySection scrollAngle={scrollAngle} />
          </div>

          {/* 10. THE JOURNEY — Horizontal Chronicle Timeline */}
          <div id="journey-timeline">
            <JourneyTimeline scrollAngle={scrollAngle} />
          </div>

          {/* 11. INTERACTIVE TERMINAL — KRITARTH@AI-LAB CLI Engine */}
          <div id="terminal-section">
            <InteractiveTerminal />
          </div>

          {/* 12. CONTACT — Epilogue */}
          <div id="contact-section">
            <ContactSection scrollAngle={scrollAngle} />
          </div>

          {/* 13. FINAL CLIMAX FRAME */}
          <FinalFrame />
        </main>
      </div>
    </ScrollCameraProvider>
  );
}

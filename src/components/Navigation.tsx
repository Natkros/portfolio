import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Terminal, Film, Sparkles, Clapperboard, ChevronRight, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/audio';
import kritarthPhoto from '../assets/images/kritarth_photo.webp';

interface NavigationProps {
  onOpenTerminal: () => void;
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenTerminal, activeSection }) => {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const next = sound.toggle();
    setSoundEnabled(next);
  };

  const navLinks = [
    { label: 'PROLOGUE', href: '#hero-section' },
    { label: 'ACT I: PROFILE', href: '#profile-about' },
    { label: 'ACT II: THE MATRIX', href: '#ai-identity' },
    { label: 'ACT III: SYSTEMS', href: '#work-case-studies' },
    { label: 'ACT IV: ARCHITECTURE', href: '#system-architecture' },
    { label: 'STACK', href: '#tech-stack' },
    { label: 'NEURAL CORE', href: '#neural-core' },
    { label: 'TIMELINE', href: '#journey-timeline' },
    { label: 'EPILOGUE', href: '#contact-section' },
  ];

  const handleNavClick = (href: string) => {
    sound.playClick(900, 0.03);
    setDrawerOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 font-mono ${
          scrolled
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          
          {/* Left: Identity / Movie Title Stamp */}
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero-section');
            }}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            {/* Small Glowing Avatar */}
            <div className="relative w-8 h-8 rounded-full border border-[#E50914] p-0.5 shadow-[0_0_12px_rgba(229,9,20,0.5)] group-hover:scale-110 transition-transform">
              <img
                src={kritarthPhoto}
                alt="Kritarth"
                className="w-full h-full object-cover object-top rounded-full"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-black" />
            </div>

            <div className="flex items-center space-x-2">
              <span className="whitespace-nowrap font-bebas text-xl sm:text-2xl tracking-wider text-white group-hover:text-[#E50914] transition-colors">
                KRITARTH SAXENA
              </span>
              <span className="text-[10px] text-gray-400 font-semibold px-2 py-0.5 rounded bg-white/5 border border-white/10 ml-2 hidden 2xl:inline-block whitespace-nowrap">
                AI / ML ENGINEER // 2026
              </span>
            </div>
          </a>

          {/* Center: Cinematic Scene Nav (Desktop) */}
          <nav className="hidden xl:flex items-center space-x-4 whitespace-nowrap text-xs text-gray-300 font-medium">
            {navLinks.slice(0, 6).map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 text-gray-400 hover:text-white transition-colors uppercase tracking-widest text-[11px] group"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#E50914] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right: Sound, Terminal & Circular Reel Menu Controls */}
          <div className="flex items-center space-x-3">
            {/* Terminal Command Button */}
            <button
              onClick={() => {
                sound.playTerminalBeep();
                onOpenTerminal();
              }}
              title="Launch Neural CLI Terminal"
              className="p-2 rounded-full border border-white/15 hover:border-[#E50914] hover:bg-[#E50914]/10 text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-[#E50914]" />
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={soundEnabled ? 'Mute Cinema Audio Engine' : 'Enable Cinema Audio Engine'}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                soundEnabled
                  ? 'border-[#E50914] bg-[#E50914]/20 text-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.4)]'
                  : 'border-white/15 hover:border-white/40 text-gray-400 hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Movie Clapper / Drawer Button */}
            <button
              onClick={() => {
                sound.playClick(1000, 0.04);
                setDrawerOpen(!drawerOpen);
              }}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/20 hover:border-[#E50914] bg-white/5 hover:bg-white/10 text-white text-xs transition-all cursor-pointer"
            >
              <Clapperboard className="w-3.5 h-3.5 text-[#E50914]" />
              <span className="hidden sm:inline font-bold tracking-wider">SCENES</span>
            </button>
          </div>

        </div>
      </header>

      {/* Cinematic Fullscreen Scene Selector Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-12 font-mono animate-fadeIn">
          {/* Drawer Header */}
          <div className="flex justify-between items-center border-b border-white/15 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-[#E50914] overflow-hidden shadow-[0_0_15px_rgba(229,9,20,0.6)]">
                <img
                  src={kritarthPhoto}
                  alt="Kritarth Saxena"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
                  <span className="font-bebas text-2xl text-white tracking-widest leading-none">
                    KRITARTH SAXENA
                  </span>
                </div>
                <span className="text-[10px] text-gray-400">
                  AI / ML ENGINEER • CINEMATIC SCENE INDEX
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                sound.playClick(600, 0.03);
                setDrawerOpen(false);
              }}
              className="p-2 rounded-full border border-white/20 text-gray-400 hover:text-white hover:border-[#E50914] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Drawer Links with Circular Motion Hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto max-w-4xl w-full mx-auto">
            {navLinks.map((item, idx) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="group flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-[#E50914] bg-white/5 hover:bg-[#E50914]/10 transition-all text-left cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <span className="font-bebas text-3xl text-gray-600 group-hover:text-[#E50914] transition-colors">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="font-syne font-bold text-lg sm:text-xl text-white group-hover:text-[#E50914] transition-colors block">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                      CHAPTER SEQUENCE • {item.href.replace('#', '')}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-[#E50914] group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-white/10 pt-4 flex justify-between items-center text-xs text-gray-500">
            <span>PRODUCED AS A CINEMATIC AI / ML MASTERPIECE</span>
            <span className="text-[#E50914]">© 2026 KRITARTH SAXENA</span>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useEffect, useState } from 'react';
import { Compass, Film, Menu, Orbit, X } from 'lucide-react';
import { BRAND, NAV_SECTIONS } from '../data/portfolioData';
import { ExperienceMode } from '../types/portfolio';

interface NavigationProps {
  activeSection: string;
  mode: ExperienceMode;
  onModeChange: (mode: ExperienceMode) => void;
  onNavigate: (sectionId: string) => void;
  scrollProgress: number;
}

const MODES: { id: ExperienceMode; code: string; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: 'explore', code: '01', label: 'EXPLORE', Icon: Compass },
  { id: 'orbit', code: '02', label: 'ORBIT', Icon: Orbit },
  { id: 'cinematic', code: '03', label: 'CINEMATIC', Icon: Film },
];

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  mode,
  onModeChange,
  onNavigate,
  scrollProgress,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    if (mode === 'orbit') onModeChange('explore');
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled || mode === 'orbit'
            ? 'bg-[#08090B]/82 backdrop-blur-xl border-b border-[#C7CCD2]/15'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Top ultra-thin scroll progress hairline */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#1C1F25]/60">
          <div
            className="h-full bg-gradient-to-r from-[#8E95A0] via-[#F4F1EA] to-[#C7CCD2] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${Math.max(0.01, scrollProgress)})` }}
          />
        </div>

        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-20 flex items-center justify-between gap-4">
          {/* Brand: TS Monogram + THE UNCHARTED wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3.5 group text-left"
          >
            <span className="w-10 h-10 rounded-sm border border-[#C7CCD2]/30 bg-[#111317]/80 flex items-center justify-center font-editorial text-lg font-semibold tracking-wider text-chrome group-hover:border-white transition-colors">
              {BRAND.monogram}
            </span>
            <span className="flex flex-col">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#F4F1EA] uppercase">
                {BRAND.identity}
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#8E95A0] uppercase">
                {BRAND.fullName}
              </span>
            </span>
          </button>

          {/* Desktop Section Links */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {NAV_SECTIONS.map((sec) => {
              const active = activeSection === sec.id && mode !== 'orbit';
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleLinkClick(sec.id)}
                  className={`relative py-1 font-mono-tech text-[10px] tracking-[0.2em] uppercase transition-colors ${
                    active ? 'text-white' : 'text-[#8E95A0] hover:text-[#F4F1EA]'
                  }`}
                >
                  {sec.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-white transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Three Interactive Experience Modes + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center p-1 rounded-sm bg-[#111317]/85 border border-[#C7CCD2]/15"
              role="group"
              aria-label="Experience Mode Switcher"
            >
              {MODES.map(({ id, label, Icon }) => {
                const isActive = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onModeChange(id)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-all ${
                      isActive
                        ? 'bg-[#F4F1EA] text-[#08090B] font-semibold shadow-[0_0_18px_rgba(244,241,234,0.28)]'
                        : 'text-[#8E95A0] hover:text-[#F4F1EA]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#C7CCD2]/25 bg-[#111317]/80 text-[#F4F1EA] hover:border-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#08090B]/95 backdrop-blur-xl flex flex-col justify-between p-6 xl:hidden">
          <div className="flex items-center justify-between border-b border-[#C7CCD2]/15 pb-5">
            <span className="font-mono-tech text-xs tracking-[0.26em] text-[#F4F1EA] uppercase">
              {BRAND.monogram} // {BRAND.identity}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-sm border border-[#C7CCD2]/25 flex items-center justify-center text-[#F4F1EA]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3 my-auto">
            {NAV_SECTIONS.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleLinkClick(sec.id)}
                className={`flex items-center justify-between py-2.5 border-b border-[#C7CCD2]/10 text-left font-editorial text-3xl tracking-wide transition-colors ${
                  activeSection === sec.id ? 'text-white' : 'text-[#8E95A0] hover:text-white'
                }`}
              >
                <span>{sec.label}</span>
                <span className="font-mono-tech text-xs text-[#8E95A0]">0{idx + 1}</span>
              </button>
            ))}
          </div>

          {/* Mobile Mode Switcher */}
          <div className="flex flex-col gap-3 pt-4 border-t border-[#C7CCD2]/15">
            <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
              Experience Mode
            </span>
            <div className="grid grid-cols-3 gap-2">
              {MODES.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onModeChange(id);
                    setMobileOpen(false);
                  }}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-sm border font-mono-tech text-[10px] tracking-[0.16em] uppercase ${
                    mode === id
                      ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                      : 'border-[#C7CCD2]/20 text-[#C7CCD2]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

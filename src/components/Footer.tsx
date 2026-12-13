import React from 'react';
import { ArrowUp, Github, Linkedin, RotateCcw } from 'lucide-react';
import { BRAND, NAV_SECTIONS } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onReplayIntro }) => {
  return (
    <footer className="relative z-10 border-t border-[#C7CCD2]/15 bg-[#08090B]/88 backdrop-blur-xl py-16 px-5 lg:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono-tech text-[11px] tracking-[0.3em] text-[#8E95A0] uppercase">
              {BRAND.identity}
            </span>
            <span className="font-editorial text-4xl sm:text-5xl text-chrome font-semibold">
              {BRAND.firstName} {BRAND.lastName}
            </span>
            <span className="font-mono-tech text-xs tracking-[0.24em] text-[#C7CCD2]/75 uppercase">
              {BRAND.tagline}
            </span>
          </div>

          {/* Actions: GitHub, LinkedIn, Back to Top, Replay Intro */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={BRAND.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/25 bg-white/[0.04] font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#F4F1EA] hover:border-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Intro</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Navigation Shortcuts */}
        <div className="pt-8 border-t border-[#C7CCD2]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            {NAV_SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate(s.id)}
                className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase hover:text-white transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E95A0] uppercase">
            {BRAND.location}
          </span>
        </div>
      </div>
    </footer>
  );
};

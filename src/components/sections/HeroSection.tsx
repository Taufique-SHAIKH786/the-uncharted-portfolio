import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Film, Orbit } from 'lucide-react';
import { BRAND } from '../../data/portfolioData';
import { ExperienceMode } from '../../types/portfolio';

interface HeroSectionProps {
  mode: ExperienceMode;
  currentFrame: number;
  onEnterOrbit: () => void;
  onToggleCinematic: () => void;
  onExploreWorlds: () => void;
  onDiscoverWork: () => void;
  onContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  mode,
  currentFrame,
  onEnterOrbit,
  onToggleCinematic,
  onExploreWorlds,
  onDiscoverWork,
  onContact,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-14 px-5 lg:px-10"
    >
      {/* Oversized Subtle Background Editorial Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span className="font-editorial text-[14vw] leading-none tracking-[-0.04em] text-stroke-platinum uppercase opacity-55">
          {BRAND.identity}
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex-1 flex flex-col justify-between gap-12">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#C7CCD2]/60" />
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#C7CCD2] uppercase">
              {BRAND.identity} // {BRAND.tagline}
            </span>
          </div>

          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase tabular-nums">
            MUMBAI, INDIA • FRM {String(currentFrame).padStart(3, '0')} / 180
          </div>
        </motion.div>

        {/* Monumental Editorial Hero Composition (Leaves center open for monochrome portrait & 3D constellation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto pt-16 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <h1 className="font-editorial text-6xl sm:text-8xl lg:text-[104px] leading-[0.88] tracking-[-0.03em] font-semibold uppercase">
              <span className="block text-chrome">{BRAND.firstName}</span>
              <span className="block text-white/95">{BRAND.lastName}</span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="font-mono-tech text-xs tracking-[0.3em] text-[#F4F1EA] uppercase">
                {BRAND.identity}
              </span>
              <span className="text-[#454B53]">—</span>
              <span className="font-mono-tech text-xs tracking-[0.24em] text-[#8E95A0] uppercase">
                {BRAND.tagline}
              </span>
            </div>

            <p className="text-base sm:text-lg text-[#C7CCD2] max-w-xl leading-relaxed">
              {BRAND.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExploreWorlds}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-all shadow-[0_0_28px_rgba(244,241,234,0.2)]"
              >
                <span>Explore the Worlds</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDiscoverWork}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-sm obsidian-glass obsidian-glass-hover font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#F4F1EA]"
              >
                <span>Discover My Work</span>
              </button>

              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-sm border border-[#C7CCD2]/25 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
              >
                <span>Contact</span>
              </button>

              <button
                type="button"
                onClick={onEnterOrbit}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-sm border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#8E95A0] hover:border-[#C7CCD2]/60 hover:text-white transition-colors"
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>Orbit 3D</span>
              </button>

              <button
                type="button"
                onClick={onToggleCinematic}
                className={`inline-flex items-center gap-2 px-4 py-3.5 rounded-sm border font-mono-tech text-[10px] tracking-[0.2em] uppercase transition-colors ${
                  mode === 'cinematic'
                    ? 'bg-white/15 border-white text-white'
                    : 'border-[#C7CCD2]/20 text-[#8E95A0] hover:border-[#C7CCD2]/60 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{mode === 'cinematic' ? 'Exit Cinematic' : 'Cinematic'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Positioning Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pl-8"
          >
            <div className="obsidian-glass rounded-sm p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#C7CCD2]/15 pb-3">
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
                  POSITIONING
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2] uppercase">
                  VSIT • MUMBAI
                </span>
              </div>

              <p className="font-editorial text-2xl text-[#F4F1EA]">
                {BRAND.positioningTitle}
              </p>

              <div className="flex flex-wrap gap-2">
                {BRAND.positioningTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-sm bg-white/[0.04] border border-[#C7CCD2]/15 font-mono-tech text-[10px] tracking-[0.12em] text-[#C7CCD2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between pt-4 border-t border-[#C7CCD2]/10 font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
          <span>06 PERSONAL CONSTELLATION NODES ACTIVE</span>
          <span className="hidden sm:inline">SCROLL TO EVOLVE ENVIRONMENT</span>
        </div>
      </div>
    </section>
  );
};

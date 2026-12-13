import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Orbit, Play } from 'lucide-react';
import { INTEREST_ARTEFACTS } from '../../data/portfolioData';
import { ConstellationObjectId } from '../../types/portfolio';
import { WorldId } from '../../data/worldsData';

interface InterestsSectionProps {
  onFocusConstellation: (id: ConstellationObjectId) => void;
  onEnterWorld: (worldId: WorldId) => void;
}

export const InterestsSection: React.FC<InterestsSectionProps> = ({
  onFocusConstellation,
  onEnterWorld,
}) => {
  const [activeId, setActiveId] = useState(INTEREST_ARTEFACTS[0].id);
  const activeArtefact =
    INTEREST_ARTEFACTS.find((a) => a.id === activeId) || INTEREST_ARTEFACTS[0];

  return (
    <section id="interests" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              Interactive 3D Exhibition
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2">
              Beyond the Ordinary.
            </h2>
          </div>
          <p className="text-sm text-[#C7CCD2]/80 max-w-md">
            Four disciplines that shape focus, composure, and perspective outside of software—each connected to its own 3D artefact and cinematic film world.
          </p>
        </div>

        {/* Interactive Split Exhibition: Selector Column + Live Monochrome Portal Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: 4 Artefact Selector Pedestals */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {INTEREST_ARTEFACTS.map((artefact) => {
              const isSelected = artefact.id === activeId;
              return (
                <button
                  key={artefact.id}
                  type="button"
                  onClick={() => setActiveId(artefact.id)}
                  className={`text-left obsidian-glass rounded-sm p-5 transition-all duration-300 flex flex-col gap-1.5 ${
                    isSelected
                      ? 'border-[#F4F1EA]/50 bg-white/[0.06]'
                      : 'opacity-75 hover:opacity-100 hover:border-[#C7CCD2]/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                      Artefact {artefact.code} • {artefact.subtitle}
                    </span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] font-semibold">
                    {artefact.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C7CCD2]/80 leading-relaxed">
                    {artefact.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live Spatial Monochrome Portal Preview */}
          <motion.div
            key={activeArtefact.id}
            initial={{ opacity: 0.4, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 obsidian-glass rounded-sm p-4 sm:p-5 flex flex-col justify-between gap-5"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-sm overflow-hidden bg-[#060709] border border-[#C7CCD2]/15">
              <video
                key={activeArtefact.videoSrc}
                src={activeArtefact.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover grayscale contrast-115"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(8,9,11,0.04) 40%, rgba(8,9,11,0.82) 100%)',
                }}
              />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2]/85 uppercase">
                <span>
                  {activeArtefact.code} // {activeArtefact.subtitle}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Play className="w-3 h-3" />
                  <span>Live Footage</span>
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-5xl text-chrome font-semibold">
                    {activeArtefact.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onFocusConstellation(activeArtefact.constellationId)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm obsidian-glass font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
                  >
                    <Orbit className="w-3.5 h-3.5" />
                    <span>Inspect 3D Artefact</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnterWorld(activeArtefact.worldId)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
                  >
                    <span>Enter 3D World</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowRight, Compass, RotateCcw, X } from 'lucide-react';
import { CONSTELLATION_NODES } from '../data/portfolioData';
import { ConstellationObjectId, ExperienceMode } from '../types/portfolio';

interface OrbitModeOverlayProps {
  mode: ExperienceMode;
  selectedId: ConstellationObjectId | null;
  onSelect: (id: ConstellationObjectId | null) => void;
  onExitOrbit: () => void;
  onNavigateSection: (sectionHash: string) => void;
}

export const OrbitModeOverlay: React.FC<OrbitModeOverlayProps> = ({
  mode,
  selectedId,
  onSelect,
  onExitOrbit,
  onNavigateSection,
}) => {
  const selectedNode = CONSTELLATION_NODES.find((n) => n.id === selectedId) || null;

  if (mode !== 'orbit' && !selectedNode) return null;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none flex flex-col justify-between pt-24 pb-7 px-5 lg:px-10">
      {/* Top Info Banner in Orbit Mode */}
      {mode === 'orbit' && (
        <div className="max-w-[1440px] mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="obsidian-glass pointer-events-auto rounded-sm px-5 py-3.5 max-w-md">
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#C7CCD2] uppercase block">
              ORBIT MODE // THE UNCHARTED UNIVERSE
            </span>
            <p className="text-xs text-[#C7CCD2]/80 mt-1">
              Drag anywhere to orbit the 3D installation around the TS Monogram. Click any of the 6 metallic sculptures to inspect and focus the camera.
            </p>
          </div>

          <button
            type="button"
            onClick={onExitOrbit}
            className="pointer-events-auto self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-sm obsidian-glass font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Return to Explore</span>
          </button>
        </div>
      )}

      {/* Selected Constellation Object Inspector Card */}
      {selectedNode && (
        <div className="max-w-[1440px] mx-auto w-full flex justify-end my-auto">
          <div className="obsidian-glass pointer-events-auto rounded-sm p-6 sm:p-7 max-w-md w-full flex flex-col gap-4 border-[#F4F1EA]/35">
            <div className="flex items-start justify-between gap-4 border-b border-[#C7CCD2]/15 pb-3.5">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
                  CONSTELLATION NODE {selectedNode.code}
                </span>
                <h3 className="font-editorial text-3xl text-chrome font-semibold mt-0.5">
                  {selectedNode.title}
                </h3>
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C7CCD2] uppercase">
                  {selectedNode.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelect(null)}
                aria-label="Close object focus"
                className="w-8 h-8 rounded-sm border border-[#C7CCD2]/25 flex items-center justify-center text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#C7CCD2]/90 leading-relaxed">
              {selectedNode.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  const target = selectedNode.targetSection;
                  onSelect(null);
                  onExitOrbit();
                  onNavigateSection(target);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
              >
                <span>{selectedNode.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onSelect(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-[#C7CCD2]/25 text-[#C7CCD2] font-mono-tech text-[10px] tracking-[0.18em] uppercase hover:border-white hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset View</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom 6-Object Quick Selector Dock in Orbit Mode */}
      {mode === 'orbit' && (
        <div className="max-w-[1440px] mx-auto w-full flex justify-center">
          <div className="obsidian-glass pointer-events-auto rounded-sm p-1.5 flex flex-wrap items-center justify-center gap-1.5">
            {CONSTELLATION_NODES.map((node) => {
              const active = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelect(active ? null : node.id)}
                  className={`px-3 py-2 rounded-sm font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-all ${
                    active
                      ? 'bg-[#F4F1EA] text-[#08090B] font-semibold'
                      : 'text-[#C7CCD2] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {node.code} {node.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

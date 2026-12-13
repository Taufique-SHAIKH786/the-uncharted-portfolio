import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '../../data/portfolioData';

export const ProcessSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="process" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div>
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
            04 // CREATIVE PROCESS
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2">
            FROM IDEAS TO EXECUTION.
          </h2>
        </div>

        {/* Interactive Horizontal 3-Stage Progression */}
        <div className="relative">
          {/* Connecting Metallic Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-[#C7CCD2]/15"
          >
            <div
              className="h-full bg-gradient-to-r from-white via-[#C7CCD2] to-transparent transition-all duration-500"
              style={{ width: `${((activeIdx + 1) / PROCESS_STAGES.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={stage.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className={`text-left obsidian-glass rounded-sm p-7 flex flex-col gap-5 transition-all duration-300 ${
                    isActive
                      ? 'border-[#F4F1EA]/45 shadow-[0_24px_60px_-20px_rgba(244,241,234,0.16)]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono-tech text-xs transition-colors ${
                        isActive
                          ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                          : 'border-[#C7CCD2]/30 text-[#C7CCD2]'
                      }`}
                    >
                      {stage.code}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                      STAGE {stage.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-3xl text-[#F4F1EA] font-semibold">
                      {stage.title}
                    </h3>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C7CCD2]/80 uppercase mt-1">
                      {stage.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-[#C7CCD2]/85 leading-relaxed">{stage.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#C7CCD2]/10">
                    {stage.deliverables.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-1 rounded-sm bg-[#08090B]/70 border border-[#C7CCD2]/15 font-mono-tech text-[10px] text-[#8E95A0]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

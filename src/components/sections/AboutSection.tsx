import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left: Real Monochrome Portrait in Architectural Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="obsidian-glass rounded-sm p-3 relative overflow-hidden">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#08090B]">
              <img
                src="/frames/ezgif-frame-001.jpg"
                alt="Portrait of Taufique Shaikh in dark studio lighting"
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/92 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase block">
                    Wadala, Mumbai
                  </span>
                  <span className="font-editorial text-2xl text-[#F4F1EA]">Taufique Shaikh</span>
                </div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2] uppercase">
                  TY B.Sc. IT
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Human, Grounded, Authentic Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-7"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              About Me
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold tracking-tight">
              Beyond the Code.
            </h2>
          </div>

          {/* Single Memorable Poetic Opening Line */}
          <p className="font-editorial italic text-2xl sm:text-3xl text-[#F4F1EA] leading-snug border-l border-[#C7CCD2]/35 pl-5">
            {ABOUT_CONTENT.openingLine}
          </p>

          {/* Clear, Grounded Professional Paragraphs */}
          <div className="obsidian-glass rounded-sm p-6 sm:p-8 flex flex-col gap-4 text-sm sm:text-base text-[#C7CCD2] leading-relaxed">
            {ABOUT_CONTENT.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Four Honest Working Principles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ABOUT_CONTENT.principles.map((p) => (
              <div
                key={p.label}
                className="p-4 rounded-sm bg-[#111317]/65 border border-[#C7CCD2]/12 flex flex-col gap-1"
              >
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#F4F1EA] uppercase">
                  {p.label}
                </span>
                <span className="text-xs sm:text-sm text-[#8E95A0] leading-relaxed">
                  {p.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

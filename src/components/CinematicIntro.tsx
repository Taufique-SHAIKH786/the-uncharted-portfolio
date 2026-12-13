import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/portfolioData';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ visible, onComplete }) => {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    setPhase(0);
    const t1 = window.setTimeout(() => setPhase(1), 550);  // Light source + portrait reveal
    const t2 = window.setTimeout(() => setPhase(2), 1650); // Camera approach toward eyes + eye-focus flash
    const t3 = window.setTimeout(() => setPhase(3), 2600); // Pull outward + typography reveal
    const t4 = window.setTimeout(() => onComplete(), 3800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[90] bg-[#040506] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-label="Cinematic introduction"
        >
          {/* Step 1-2: Subtle Chiaroscuro Light Source */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: phase >= 1 ? 0.55 : 0.15,
              scale: phase === 2 ? 1.5 : 1,
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[62vw] h-[62vw] max-w-[720px] max-h-[720px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(244,241,234,0.16) 0%, rgba(199,204,210,0.06) 35%, rgba(8,9,11,0) 70%)',
            }}
          />

          {/* Step 3-6: Portrait Reveal -> Camera Approach to Eyes -> Pull Outward */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{
              opacity: phase === 0 ? 0 : phase === 1 ? 0.75 : phase === 2 ? 0.95 : 0.35,
              scale: phase === 1 ? 1.06 : phase === 2 ? 1.42 : 1.0,
              y: phase === 2 ? '8%' : '0%',
            }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <img
              src="/frames/ezgif-frame-001.jpg"
              alt="Monochrome studio portrait of Taufique Shaikh"
              className="w-full h-full object-cover object-[50%_32%] grayscale contrast-125"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 38%, rgba(4,5,6,0.05) 18%, rgba(4,5,6,0.92) 78%)',
              }}
            />
          </motion.div>

          {/* Step 5: Elegant Eye-Line Silver Light Sweep */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{
              opacity: phase === 2 ? [0, 0.85, 0] : 0,
              scaleX: phase === 2 ? [0.1, 1, 1.3] : 0,
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[38%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
          />

          {/* Step 7: Brand Typography Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 18, letterSpacing: '0.42em' }}
            animate={{
              opacity: phase >= 3 ? 1 : phase === 0 ? 0.65 : 0,
              y: phase >= 3 ? 0 : 12,
              letterSpacing: phase >= 3 ? '0.28em' : '0.42em',
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-6 flex flex-col items-center gap-3 pointer-events-none"
          >
            <span className="font-mono-tech text-[11px] uppercase text-[#C7CCD2]/80 tracking-[0.35em]">
              {phase === 0 ? 'INITIALIZING UNIVERSE' : BRAND.identity}
            </span>
            {phase >= 3 && (
              <>
                <h1 className="font-editorial text-5xl sm:text-7xl md:text-8xl text-chrome font-semibold tracking-tight">
                  {BRAND.firstName} {BRAND.lastName}
                </h1>
                <p className="font-mono-tech text-xs uppercase tracking-[0.32em] text-[#C7CCD2]/75">
                  {BRAND.tagline}
                </p>
              </>
            )}
          </motion.div>

          {/* Skip Intro Button (Always Accessible) */}
          <button
            type="button"
            onClick={onComplete}
            className="fixed bottom-8 right-8 z-20 px-4 py-2 rounded-sm border border-[#C7CCD2]/25 bg-[#08090B]/70 backdrop-blur-md font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

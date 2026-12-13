import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, BookOpen, Check, Copy, Share2, X } from 'lucide-react';
import {
  EMOTIONAL_DIMENSIONS,
  EmotionalDimensionId,
  PURSUIT_WORLDS,
  SUPPLIED_SHAYARI,
  WorldId,
} from '../../data/worldsData';
import { FourWorldsCanvas } from './FourWorldsCanvas';

interface ThePursuitExperienceProps {
  onSkipToCreation: () => void;
}

export const ThePursuitExperience: React.FC<ThePursuitExperienceProps> = ({
  onSkipToCreation,
}) => {
  const stageRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeWorld, setActiveWorld] = useState<WorldId>('freedom');
  const [activeEmotion, setActiveEmotion] = useState<EmotionalDimensionId>('ishq');
  const [readerOpen, setReaderOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebglOk(!!(c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const stage = stageRef.current;
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / scrollable));
        setProgress(p);

        if (p < 0.25) setActiveWorld('freedom');
        else if (p < 0.5) setActiveWorld('aim');
        else if (p < 0.74) setActiveWorld('discipline');
        else setActiveWorld('expression');
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const jumpToWorld = (world: (typeof PURSUIT_WORLDS)[number]) => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    const targetY = stageTop + scrollable * world.progressCenter;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const currentWorld = PURSUIT_WORLDS.find((w) => w.id === activeWorld) || PURSUIT_WORLDS[0];
  const currentEmotion =
    EMOTIONAL_DIMENSIONS.find((e) => e.id === activeEmotion) || EMOTIONAL_DIMENSIONS[0];
  const dimensionVerses = SUPPLIED_SHAYARI.filter((v) => v.dimension === activeEmotion);

  const handleCopyVerse = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleShareVerse = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'THE UNCHARTED — Taufique Shaikh', text });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopyVerse('share', text);
    }
  };

  return (
    <section
      id="worlds"
      ref={stageRef}
      aria-label="The Pursuit — Four Worlds, One Identity"
      className="relative w-full h-[600vh] bg-[#08090B]"
    >
      {/* Full-Screen Sticky 3D Cinema Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen h-[100dvh] overflow-hidden bg-[#08090B]">
        {/* 3D WebGL Four Worlds Stage (with graceful HTML5 fallback if WebGL is unavailable) */}
        {webglOk ? (
          <div className="absolute inset-0">
            <FourWorldsCanvas
              pursuitProgress={progress}
              activeWorld={activeWorld}
              activeEmotion={activeEmotion}
            />
          </div>
        ) : (
          <video
            key={currentWorld.videoSrc}
            src={currentWorld.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-115 opacity-75"
          />
        )}

        {/* Subtle Portrait Emergence in Background of World 04 (The Expression) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
            activeWorld === 'expression' ? 'opacity-15' : 'opacity-0'
          }`}
        >
          <img
            src="/frames/ezgif-frame-001.jpg"
            alt=""
            className="w-full h-full object-cover object-[50%_30%] grayscale contrast-125"
          />
        </div>

        {/* Soft Edge Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 22%, rgba(8,9,11,0.08) 72%, rgba(8,9,11,0.88) 100%)',
          }}
        />

        {/* Top HUD: World Switcher & Skip to Creation */}
        <div className="absolute top-24 inset-x-0 z-20 px-5 lg:px-10 pointer-events-none">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="pointer-events-auto obsidian-glass rounded-sm p-1 flex flex-wrap items-center gap-1">
              {PURSUIT_WORLDS.map((w) => {
                const isActive = w.id === activeWorld;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => jumpToWorld(w)}
                    className={`px-3 py-1.5 rounded-sm font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-all ${
                      isActive
                        ? 'bg-[#F4F1EA] text-[#08090B] font-semibold'
                        : 'text-[#8E95A0] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {w.code.replace('WORLD ', '')} {w.title.replace('THE ', '')}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onSkipToCreation}
              className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-sm obsidian-glass font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
            >
              <span>Skip to The Creation</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Chapter Overlay */}
        <div className="absolute bottom-7 inset-x-0 z-20 px-5 lg:px-10 pointer-events-none">
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentWorld.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1.5 max-w-xl"
              >
                <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-[#8E95A0] uppercase">
                  <span>{currentWorld.code}</span>
                  <span>•</span>
                  <span className="text-[#C7CCD2]">{currentWorld.activity}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline text-[#8E95A0]">{currentWorld.trailForm}</span>
                </div>
                <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold tracking-tight leading-none">
                  {currentWorld.title}
                </h2>
                <p className="font-editorial italic text-lg sm:text-xl text-[#C7CCD2]/90">
                  {currentWorld.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* World 04 Exclusive: Five Emotional Dimensions + Distraction-Free Reader Trigger */}
            {activeWorld === 'expression' ? (
              <div className="pointer-events-auto obsidian-glass rounded-sm p-4 flex flex-col gap-3 max-w-xl">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                    FIVE EMOTIONAL DIMENSIONS
                  </span>
                  <button
                    type="button"
                    onClick={() => setReaderOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[10px] font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Reading Sanctuary</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {EMOTIONAL_DIMENSIONS.map((dim) => {
                    const active = dim.id === activeEmotion;
                    return (
                      <button
                        key={dim.id}
                        type="button"
                        onClick={() => setActiveEmotion(dim.id)}
                        className={`px-3 py-1.5 rounded-sm border font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-all ${
                          active
                            ? 'bg-white/15 border-white text-white'
                            : 'border-[#C7CCD2]/20 text-[#8E95A0] hover:border-[#C7CCD2]/60 hover:text-[#F4F1EA]'
                        }`}
                      >
                        {dim.title}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#C7CCD2]/15 text-xs">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-base text-[#F4F1EA]"
                      style={{ fontFamily: '"Noto Nastaliq Urdu", serif' }}
                    >
                      {currentEmotion.urdu}
                    </span>
                    <span className="text-[#454B53]">•</span>
                    <span
                      className="text-sm text-[#C7CCD2]"
                      style={{ fontFamily: '"Noto Serif Devanagari", serif' }}
                    >
                      {currentEmotion.hindi}
                    </span>
                  </div>
                  <span className="text-[#8E95A0]">{currentEmotion.meaning}</span>
                </div>
              </div>
            ) : (
              /* Signature Platinum Trail Progress Indicator */
              <div className="hidden md:flex flex-col items-end gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
                  THE PURSUIT // {Math.round(progress * 100)}%
                </span>
                <div className="w-48 h-[2px] bg-[#1C1F25] overflow-hidden rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-[#8E95A0] via-white to-[#C7CCD2]"
                    style={{ width: `${Math.max(4, progress * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Distraction-Free Shayari & Poetry Reading Sanctuary (Strict Authorship Rule) */}
      <AnimatePresence>
        {readerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReaderOpen(false)}
            className="fixed inset-0 z-50 bg-[#050608]/95 backdrop-blur-xl flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-label="The Expression — Shayari Reading Sanctuary"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="obsidian-glass rounded-sm max-w-2xl w-full max-h-[86vh] overflow-y-auto p-7 sm:p-10 flex flex-col gap-6 border-[#F4F1EA]/30"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#C7CCD2]/15 pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
                    WORLD 04 // THE EXPRESSION
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-chrome font-semibold mt-1">
                    {currentEmotion.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span
                      className="text-lg text-[#F4F1EA]"
                      style={{ fontFamily: '"Noto Nastaliq Urdu", serif' }}
                    >
                      {currentEmotion.urdu}
                    </span>
                    <span className="text-[#454B53]">•</span>
                    <span
                      className="text-base text-[#C7CCD2]"
                      style={{ fontFamily: '"Noto Serif Devanagari", serif' }}
                    >
                      {currentEmotion.hindi}
                    </span>
                    <span className="text-[#454B53]">•</span>
                    <span className="text-xs text-[#8E95A0]">{currentEmotion.meaning}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReaderOpen(false)}
                  aria-label="Close reading sanctuary"
                  className="w-9 h-9 rounded-sm border border-[#C7CCD2]/25 flex items-center justify-center text-[#C7CCD2] hover:border-white hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Switch dimension inside reader */}
              <div className="flex flex-wrap gap-1.5">
                {EMOTIONAL_DIMENSIONS.map((dim) => (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => setActiveEmotion(dim.id)}
                    className={`px-3 py-1.5 rounded-sm border font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-all ${
                      dim.id === activeEmotion
                        ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                        : 'border-[#C7CCD2]/20 text-[#8E95A0] hover:text-white'
                    }`}
                  >
                    {dim.title}
                  </button>
                ))}
              </div>

              {/* Render ONLY Taufique's actual supplied Shayari */}
              {dimensionVerses.length > 0 ? (
                <div className="flex flex-col gap-5">
                  {dimensionVerses.map((v) => {
                    const combinedText = [v.urdu, v.hindi, v.english].filter(Boolean).join('\n');
                    return (
                      <article
                        key={v.id}
                        className="p-6 rounded-sm bg-[#08090B]/80 border border-[#C7CCD2]/15 flex flex-col gap-3"
                      >
                        {v.urdu && (
                          <p
                            dir="rtl"
                            className="text-2xl leading-loose text-[#F4F1EA]"
                            style={{ fontFamily: '"Noto Nastaliq Urdu", serif' }}
                          >
                            {v.urdu}
                          </p>
                        )}
                        {v.hindi && (
                          <p
                            className="text-lg leading-relaxed text-[#C7CCD2]"
                            style={{ fontFamily: '"Noto Serif Devanagari", serif' }}
                          >
                            {v.hindi}
                          </p>
                        )}
                        {v.english && (
                          <p className="font-editorial italic text-xl text-[#C7CCD2]">
                            {v.english}
                          </p>
                        )}
                        <div className="flex items-center gap-3 pt-2 border-t border-[#C7CCD2]/10">
                          <button
                            type="button"
                            onClick={() => handleCopyVerse(v.id, combinedText)}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:text-white"
                          >
                            {copiedId === v.id ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedId === v.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleShareVerse(combinedText)}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:text-white"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="p-7 rounded-sm bg-[#08090B]/80 border border-dashed border-[#C7CCD2]/25 flex flex-col gap-3 text-center">
                  <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase">
                    AUTHENTIC ARCHIVE // {currentEmotion.title}
                  </span>
                  <p className="font-editorial italic text-2xl text-[#F4F1EA]">
                    Some words wait for their author&apos;s own ink.
                  </p>
                  <p className="text-xs sm:text-sm text-[#8E95A0] max-w-md mx-auto leading-relaxed">
                    Original verses from Taufique Shaikh&apos;s personal notebooks will appear here as they are added. Explore the curated sample anthology in The Expression section below.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

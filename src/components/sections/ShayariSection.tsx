import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Feather,
  Share2,
  Shuffle,
  X,
} from 'lucide-react';
import {
  CURATED_SHAYARI,
  CuratedVerse,
  SHAYARI_CATEGORIES,
  ShayariCategoryId,
} from '../../data/shayariData';

export const ShayariSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ShayariCategoryId>('all');
  const [expanded, setExpanded] = useState(false);
  const [readingVerse, setReadingVerse] = useState<CuratedVerse | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredVerses = useMemo(() => {
    const pool =
      activeCategory === 'all'
        ? CURATED_SHAYARI
        : CURATED_SHAYARI.filter((v) => v.category === activeCategory);
    return expanded ? pool : pool.slice(0, activeCategory === 'all' ? 6 : 4);
  }, [activeCategory, expanded]);

  const totalInCategory =
    activeCategory === 'all'
      ? CURATED_SHAYARI.length
      : CURATED_SHAYARI.filter((v) => v.category === activeCategory).length;

  const activeCategoryMeta =
    SHAYARI_CATEGORIES.find((c) => c.id === activeCategory) || SHAYARI_CATEGORIES[0];

  const formatForShare = (v: CuratedVerse) =>
    [v.scriptText, v.transliteration, v.english].filter(Boolean).join('\n\n');

  const handleCopy = async (v: CuratedVerse) => {
    try {
      await navigator.clipboard.writeText(formatForShare(v));
      setCopiedId(v.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleStepVerse = (dir: -1 | 1) => {
    if (!readingVerse) return;
    const pool =
      activeCategory === 'all'
        ? CURATED_SHAYARI
        : CURATED_SHAYARI.filter((v) => v.category === activeCategory);
    const idx = pool.findIndex((v) => v.id === readingVerse.id);
    const nextIdx = (idx + dir + pool.length) % pool.length;
    setReadingVerse(pool[nextIdx]);
  };

  const handleShuffleVerse = () => {
    const pool =
      activeCategory === 'all'
        ? CURATED_SHAYARI
        : CURATED_SHAYARI.filter((v) => v.category === activeCategory);
    if (pool.length <= 1) return;
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (readingVerse && pick.id === readingVerse.id) {
      pick = pool[(pool.findIndex((v) => v.id === readingVerse.id) + 1) % pool.length];
    }
    setReadingVerse(pick);
  };

  const handleShare = async (v: CuratedVerse) => {
    const text = formatForShare(v);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'THE EXPRESSION — THE UNCHARTED', text });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopy(v);
    }
  };

  return (
    <section
      id="expression"
      className="relative py-32 px-5 lg:px-10 border-t border-[#C7CCD2]/10 overflow-hidden"
    >
      {/* Subtle Portrait & Ink Atmosphere Behind the Poetry Universe */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
      >
        <img
          src="/frames/ezgif-frame-001.jpg"
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-[50%_28%] grayscale contrast-125"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col gap-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              <Feather className="w-3.5 h-3.5" />
              <span>The Expression</span>
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold">
              A Universe of Words.
            </h2>
            <p className="font-editorial italic text-xl text-[#C7CCD2]/85">
              {activeCategoryMeta.tagline}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#8E95A0] max-w-md leading-relaxed">
            A curated original collection across Hindi, Urdu, and English—rooted in respect, kindness, hope, character, gratitude, courage, and inner peace. Click any verse for distraction-free reading.
          </p>
        </div>

        {/* 7 Emotional Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter Shayari by emotion"
        >
          {SHAYARI_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpanded(false);
                }}
                className={`px-3.5 py-2 rounded-sm border font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-all ${
                  active
                    ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                    : 'obsidian-glass text-[#C7CCD2] border-[#C7CCD2]/15 hover:border-white hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Curated Verse Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredVerses.map((verse, idx) => (
            <motion.article
              key={verse.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
              className="obsidian-glass obsidian-glass-hover rounded-sm p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                  <span>{SHAYARI_CATEGORIES.find((c) => c.id === verse.category)?.label}</span>
                  <span>{verse.languageLabel}</span>
                </div>

                {verse.scriptText && (
                  <p
                    dir={verse.scriptType === 'urdu' ? 'rtl' : 'ltr'}
                    className={`whitespace-pre-line text-[#F4F1EA] ${
                      verse.scriptType === 'urdu'
                        ? 'text-xl sm:text-2xl leading-[2.15]'
                        : 'text-lg sm:text-xl leading-relaxed'
                    }`}
                    style={
                      verse.scriptType === 'urdu'
                        ? { fontFamily: '"Noto Nastaliq Urdu", serif' }
                        : { fontFamily: '"Noto Serif Devanagari", serif' }
                    }
                  >
                    {verse.scriptText}
                  </p>
                )}

                <p className="font-editorial italic text-xl sm:text-2xl text-[#F4F1EA]/95 whitespace-pre-line leading-snug">
                  {verse.transliteration}
                </p>

                <p className="text-xs sm:text-sm text-[#8E95A0] leading-relaxed">
                  {verse.english}
                </p>
              </div>

              <div className="pt-4 border-t border-[#C7CCD2]/15 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setReadingVerse(verse)}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#F4F1EA] hover:text-white transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Quietly</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(verse)}
                    aria-label="Copy verse"
                    className="p-1.5 rounded-sm border border-[#C7CCD2]/15 text-[#8E95A0] hover:border-white hover:text-white transition-colors"
                  >
                    {copiedId === verse.id ? (
                      <Check className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(verse)}
                    aria-label="Share verse"
                    className="p-1.5 rounded-sm border border-[#C7CCD2]/15 text-[#8E95A0] hover:border-white hover:text-white transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Expand / Collapse Collection */}
        {totalInCategory > filteredVerses.length || expanded ? (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm obsidian-glass font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
            >
              <span>
                {expanded
                  ? 'Show Featured Selection'
                  : `Expand Full Collection (${totalInCategory} Verses)`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        ) : null}
      </div>

      {/* Distraction-Free Reading View Modal */}
      <AnimatePresence>
        {readingVerse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReadingVerse(null)}
            className="fixed inset-0 z-50 bg-[#040506]/96 backdrop-blur-2xl flex items-center justify-center p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Distraction-free verse reader"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full flex flex-col gap-8 text-center relative p-6 sm:p-10 obsidian-glass rounded-sm border-[#F4F1EA]/25"
            >
              <button
                type="button"
                onClick={() => setReadingVerse(null)}
                aria-label="Close reader"
                className="absolute top-5 right-5 w-9 h-9 rounded-sm border border-[#C7CCD2]/20 flex items-center justify-center text-[#C7CCD2] hover:border-white hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#8E95A0] uppercase">
                THE EXPRESSION //{' '}
                {SHAYARI_CATEGORIES.find((c) => c.id === readingVerse.category)?.label}
              </span>

              {readingVerse.scriptText && (
                <p
                  dir={readingVerse.scriptType === 'urdu' ? 'rtl' : 'ltr'}
                  className={`whitespace-pre-line text-[#F4F1EA] ${
                    readingVerse.scriptType === 'urdu'
                      ? 'text-3xl sm:text-4xl leading-[2.3]'
                      : 'text-2xl sm:text-3xl leading-relaxed'
                  }`}
                  style={
                    readingVerse.scriptType === 'urdu'
                      ? { fontFamily: '"Noto Nastaliq Urdu", serif' }
                      : { fontFamily: '"Noto Serif Devanagari", serif' }
                  }
                >
                  {readingVerse.scriptText}
                </p>
              )}

              <p className="font-editorial italic text-2xl sm:text-3xl text-[#F4F1EA]/95 whitespace-pre-line leading-relaxed">
                {readingVerse.transliteration}
              </p>

              <p className="text-sm sm:text-base text-[#8E95A0] max-w-lg mx-auto leading-relaxed">
                {readingVerse.english}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4 border-t border-[#C7CCD2]/15">
                <button
                  type="button"
                  onClick={() => handleStepVerse(-1)}
                  aria-label="Previous verse"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleShuffleVerse}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[#C7CCD2]/25 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Feel Another</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepVerse(1)}
                  aria-label="Next verse"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="hidden sm:inline text-[#454B53]">|</span>
                <button
                  type="button"
                  onClick={() => handleCopy(readingVerse)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#C7CCD2]/25 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
                >
                  {copiedId === readingVerse.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedId === readingVerse.id ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare(readingVerse)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

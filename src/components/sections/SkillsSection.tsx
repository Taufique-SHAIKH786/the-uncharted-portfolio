import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronDown, Code2, Cpu, Palette } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  development: Code2,
  'ai-workflows': Cpu,
  'design-content': Palette,
  productivity: Briefcase,
};

export const SkillsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('development');

  return (
    <section id="skills" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              Skills &amp; Tools
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2">
              Working Capability.
            </h2>
          </div>
          <p className="text-sm text-[#C7CCD2]/80 max-w-md">
            An honest map of the languages, AI workflows, design software, and everyday tools I rely on—without inflated labels or percentage bars.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isOpen = expandedId === category.id;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className={`obsidian-glass obsidian-glass-hover rounded-sm overflow-hidden ${
                  isOpen ? 'border-[#F4F1EA]/35' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : category.id)}
                  aria-expanded={isOpen}
                  className="w-full p-6 sm:p-7 flex items-start justify-between gap-4 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-sm bg-white/[0.04] border border-[#C7CCD2]/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#F4F1EA]" />
                    </div>
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                        {category.code} • {category.items.length} Tools
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] mt-0.5">
                        {category.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#C7CCD2]/80 mt-2 leading-relaxed">
                        {category.summary}
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-[#C7CCD2] shrink-0 mt-1 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  {!isOpen ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {category.items.map((item) => (
                        <span
                          key={item.name}
                          className="px-3 py-1.5 rounded-sm bg-[#08090B]/70 border border-[#C7CCD2]/15 font-mono-tech text-[11px] text-[#C7CCD2]"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#C7CCD2]/15">
                      {category.items.map((item) => (
                        <div
                          key={item.name}
                          className="p-3.5 rounded-sm bg-[#08090B]/75 border border-[#C7CCD2]/15 flex flex-col gap-1"
                        >
                          <span className="font-mono-tech text-xs text-[#F4F1EA] font-medium">
                            {item.name}
                          </span>
                          <span className="text-xs text-[#8E95A0] leading-snug">{item.note}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

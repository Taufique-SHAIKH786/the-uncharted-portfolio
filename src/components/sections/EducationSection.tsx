import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { LEADERSHIP_RECORDS } from '../../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              Academic Journey &amp; Leadership
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2">
              Foundation &amp; Execution.
            </h2>
          </div>
          <p className="text-sm text-[#C7CCD2]/80 max-w-md">
            Where formal study meets hands-on teamwork—clearly separating projects led from projects built as a contributing teammate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Education & Tasteful Minimal Achievement Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 obsidian-glass rounded-sm p-7 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between border-b border-[#C7CCD2]/15 pb-4">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] text-[#C7CCD2] uppercase">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E95A0] uppercase">
                Third Year
              </span>
            </div>

            <div>
              <h3 className="font-editorial text-3xl text-[#F4F1EA] font-semibold">
                B.Sc. Information Technology
              </h3>
              <p className="text-sm sm:text-base text-[#C7CCD2] mt-1.5">
                Vidyalankar School of Information Technology (VSIT)
              </p>
              <p className="text-xs text-[#8E95A0] mt-0.5">Wadala, Mumbai</p>
            </div>

            {/* Small, tasteful achievement note — never oversized or exaggerated */}
            <div className="pt-5 border-t border-[#C7CCD2]/15 flex flex-col gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                Campus Recognition
              </span>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-[#F4F1EA]">TechVista Promptopia</span>
                <span className="font-mono-tech text-[11px] text-[#8E95A0]">Second Prize</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Project Leadership vs Contributing Roles */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {LEADERSHIP_RECORDS.map((rec, idx) => (
              <motion.article
                key={rec.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="obsidian-glass obsidian-glass-hover rounded-sm p-6 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                    {rec.context}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-sm font-mono-tech text-[10px] tracking-[0.16em] uppercase border ${
                      rec.badge === 'Team Lead'
                        ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                        : 'bg-white/[0.04] text-[#C7CCD2] border-[#C7CCD2]/20'
                    }`}
                  >
                    {rec.badge}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl text-[#F4F1EA] font-semibold">
                  {rec.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C7CCD2]/85 leading-relaxed">
                  {rec.summary}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

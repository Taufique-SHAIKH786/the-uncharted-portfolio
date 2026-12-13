import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import { COMMUNITY_CONTENT, COMMUNITY_STORIES } from '../../data/communityData';

/** Restrained documentary-style connected constellation visual representing human connection & shared impact */
const CommunityConstellationArt: React.FC = () => {
  const nodes = [
    { cx: 68, cy: 130, r: 4 },
    { cx: 145, cy: 74, r: 5 },
    { cx: 162, cy: 185, r: 4 },
    { cx: 240, cy: 120, r: 7 },
    { cx: 325, cy: 76, r: 4.5 },
    { cx: 338, cy: 182, r: 5 },
    { cx: 412, cy: 126, r: 4 },
  ];

  const links: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [1, 4],
    [3, 4],
    [3, 5],
    [4, 6],
    [5, 6],
  ];

  return (
    <div className="relative h-72 sm:h-80 rounded-sm bg-[#060709] border border-[#C7CCD2]/15 overflow-hidden flex items-center justify-center">
      {/* Subtle expanding silver impact light */}
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 rounded-full animate-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(244,241,234,0.14) 0%, rgba(199,204,210,0.04) 48%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 480 250"
        className="relative z-10 w-full h-full max-w-[460px]"
        role="img"
        aria-label="Interconnected constellation of silver nodes representing human connection and community impact"
      >
        {/* Expanding concentric impact ripples */}
        <circle
          cx="240"
          cy="120"
          r="46"
          fill="none"
          stroke="rgba(199,204,210,0.22)"
          strokeWidth="0.75"
        />
        <circle
          cx="240"
          cy="120"
          r="86"
          fill="none"
          stroke="rgba(199,204,210,0.12)"
          strokeWidth="0.75"
          strokeDasharray="3 5"
        />

        {/* Interconnecting silver threads */}
        {links.map(([a, b], idx) => (
          <line
            key={idx}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="rgba(199,204,210,0.28)"
            strokeWidth="0.9"
          />
        ))}

        {/* Connected human nodes */}
        {nodes.map((n, idx) => (
          <g key={idx}>
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r + 5}
              fill="rgba(244,241,234,0.06)"
            />
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill={idx === 3 ? '#F4F1EA' : '#C7CCD2'}
            />
          </g>
        ))}
      </svg>

      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
        <span>Human Connection</span>
        <span>Shared Progress</span>
      </div>
    </div>
  );
};

export const CommunitySection: React.FC = () => {
  return (
    <section
      id="community"
      className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Narrative & Human Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              <HeartHandshake className="w-4 h-4" />
              <span>{COMMUNITY_CONTENT.eyebrow}</span>
            </span>

            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold tracking-tight">
              {COMMUNITY_CONTENT.heading}
            </h2>

            <blockquote className="font-editorial italic text-2xl sm:text-3xl text-[#F4F1EA] leading-snug border-l border-[#C7CCD2]/35 pl-5">
              &ldquo;{COMMUNITY_CONTENT.statement}&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-[#C7CCD2]/90 leading-relaxed">
              {COMMUNITY_CONTENT.reflection}
            </p>
          </motion.div>

          {/* Right: Documentary Constellation Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 obsidian-glass rounded-sm p-4 sm:p-5"
          >
            <CommunityConstellationArt />
          </motion.div>
        </div>

        {/* Three Sincere Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_CONTENT.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="obsidian-glass obsidian-glass-hover rounded-sm p-6 flex flex-col gap-3"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                {pillar.code}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] font-semibold">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#C7CCD2]/85 leading-relaxed">
                {pillar.detail}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Verified Volunteering Stories Grid (renders cleanly once real entries are added) */}
        {COMMUNITY_STORIES.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMUNITY_STORIES.map((story) => (
              <article
                key={story.id}
                className="obsidian-glass rounded-sm p-6 flex flex-col gap-4"
              >
                {story.photoSrc && (
                  <img
                    src={story.photoSrc}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-56 object-cover rounded-sm grayscale contrast-115"
                  />
                )}
                <div>
                  {story.organisation && (
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                      {story.organisation}
                      {story.period ? ` • ${story.period}` : ''}
                    </span>
                  )}
                  <h3 className="font-editorial text-2xl text-[#F4F1EA] mt-1">{story.title}</h3>
                  <p className="text-sm text-[#C7CCD2]/85 mt-2 leading-relaxed">{story.summary}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

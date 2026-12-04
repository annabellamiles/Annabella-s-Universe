import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Sparkles, Compass } from 'lucide-react';
import { CREATIVE_SKILLS, PROCESS_STAGES, SOFTWARE_TOOLS } from '../data/portfolioData';

const STAGE_ICONS = [Compass, Layers, Sparkles];

export function ProcessAndSkillsSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <>
      {/* Creative Process Interactive Timeline */}
      <section
        id="process"
        className="relative border-t border-white/10 bg-[#09070D] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                From Idea To Final Artwork
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                My Creative{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Process.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              A focused three-stage workflow crafted to ensure every visual detail feels
              authentic, intentional, and unmistakably yours.
            </p>
          </div>

          {/* Interactive 3-Stage Timeline */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isSelected = activeStage === idx;

              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveStage(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStage(idx);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`am-glass cursor-pointer rounded-2xl p-7 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3] ${
                    isSelected
                      ? 'border-[#FF4FA3]/55 shadow-[0_20px_48px_-18px_rgba(255,79,163,0.28)]'
                      : 'hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#FF4FA3]">
                      {stage.step}.
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#FF4FA3]/50 bg-[#FF4FA3]/15 text-[#FFB6D9]'
                          : 'border-white/10 bg-white/5 text-white/65'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-white">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {stage.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-white/65 sm:text-sm">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex items-baseline gap-2">
                        <span aria-hidden="true" className="text-[#9B5CFF]">✦</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Software & Creative Skills Section (No Invented Percentages) */}
      <section className="relative border-t border-white/10 bg-[#0D0914] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Software Stack */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                Creative Toolkit
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Software &amp;{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Workflows.
                </span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SOFTWARE_TOOLS.map((tool, idx) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="am-glass am-glass-hover rounded-xl p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-white">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {tool.focus}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Core Disciplines & Skills */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#09070D]/80 p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                  Core Disciplines
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Creative Skills
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Every commission draws across these interconnected disciplines for cohesive
                  visual storytelling.
                </p>

                <ul className="mt-7 divide-y divide-white/10">
                  {CREATIVE_SKILLS.map((skill, idx) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-3 text-sm font-medium text-white/85"
                    >
                      <span>{skill}</span>
                      <span className="text-xs tabular-nums text-[#FF4FA3]/80">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

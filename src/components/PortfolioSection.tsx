import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bell, Heart, Sparkles, Star, Tv, X, Zap } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolioData';

function InteractiveConceptVisual({
  type,
  expanded = false,
}: {
  type: NonNullable<PortfolioProject['interactiveType']>;
  expanded?: boolean;
}) {
  const [activeAlert, setActiveAlert] = useState<'follow' | 'sub' | 'raid'>('follow');

  if (type === 'alert-simulator') {
    const alertCopy = {
      follow: { title: 'New Follower', user: 'NovaKnight', icon: Heart, accent: '#FF4FA3' },
      sub: { title: 'Tier 1 Subscriber', user: 'VelvetValkyrie', icon: Star, accent: '#9B5CFF' },
      raid: { title: 'Incoming Raid · 48 Viewers', user: 'LunaArcade', icon: Zap, accent: '#FFB6D9' },
    }[activeAlert];
    const AlertIcon = alertCopy.icon;

    return (
      <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#1A0D26] via-[#0F0A16] to-[#09070D] p-6">
        <div className="flex w-full items-center justify-between text-[11px] tracking-wider text-white/55">
          <span>Interactive Alert Concept</span>
          <span className="text-[#FFB6D9]">16:9 Stream Safe</span>
        </div>

        {/* Simulated Live Alert Toast */}
        <motion.div
          key={activeAlert}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="my-4 flex w-full max-w-sm items-center gap-4 rounded-xl border border-[#FF4FA3]/40 bg-[#09070D]/90 px-5 py-4 shadow-[0_12px_36px_-10px_rgba(255,79,163,0.45)]"
        >
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15"
            style={{ backgroundColor: `${alertCopy.accent}22`, color: alertCopy.accent }}
          >
            <AlertIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-[#FFB6D9]">
              {alertCopy.title}
            </p>
            <p className="truncate font-display text-base font-bold text-white">
              {alertCopy.user}
            </p>
          </div>
          <Bell className="ml-auto h-4 w-4 shrink-0 text-white/35" />
        </motion.div>

        {expanded ? (
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {(['follow', 'sub', 'raid'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setActiveAlert(mode)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  activeAlert === mode
                    ? 'bg-[#FF4FA3] text-[#09070D]'
                    : 'border border-white/15 bg-white/5 text-white/75 hover:text-white'
                }`}
              >
                Trigger {mode}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-white/50">Click project to test live alert triggers</p>
        )}
      </div>
    );
  }

  if (type === 'emote-showcase') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1C0F29] via-[#100B17] to-[#09070D] p-6">
        <div className="flex items-center justify-between text-[11px] tracking-wider text-white/55">
          <span>Custom Emote Concept Sheet</span>
          <span className="text-[#FFB6D9]">28px · 56px · 112px</span>
        </div>

        <div className="my-4 grid grid-cols-3 gap-4">
          {/* Custom SVG Emote 1: Blush Star */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#09070D]/80 p-4">
            <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
              <circle cx="40" cy="40" r="30" fill="#24112F" stroke="#FF4FA3" strokeWidth="2.5" />
              <circle cx="28" cy="36" r="4" fill="#FFFFFF" />
              <circle cx="52" cy="36" r="4" fill="#FFFFFF" />
              <ellipse cx="23" cy="44" rx="5" ry="2.5" fill="#FF4FA3" opacity="0.65" />
              <ellipse cx="57" cy="44" rx="5" ry="2.5" fill="#FF4FA3" opacity="0.65" />
              <path d="M32 48 Q40 56 48 48" fill="none" stroke="#FFB6D9" strokeWidth="3" strokeLinecap="round" />
              <path d="M62 16 L65 22 L71 24 L65 26 L62 32 L59 26 L53 24 L59 22 Z" fill="#FFB6D9" />
            </svg>
            <span className="mt-2 text-xs text-white/75">StarHype</span>
          </div>

          {/* Custom SVG Emote 2: Crown GG */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#09070D]/80 p-4">
            <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
              <rect x="12" y="18" width="56" height="44" rx="14" fill="#180D24" stroke="#9B5CFF" strokeWidth="2.5" />
              <path d="M22 30 L30 20 L40 28 L50 20 L58 30 Z" fill="#FF4FA3" />
              <text
                x="40"
                y="51"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="16"
                fontWeight="700"
                fontFamily="Sora, sans-serif"
              >
                GG
              </text>
            </svg>
            <span className="mt-2 text-xs text-white/75">CrownGG</span>
          </div>

          {/* Custom SVG Emote 3: Rose Heart */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#09070D]/80 p-4">
            <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
              <path
                d="M40 64 C40 64 14 48 14 30 C14 21 21 15 29 15 C34 15 38 18 40 22 C42 18 46 15 51 15 C59 15 66 21 66 30 C66 48 40 64 40 64 Z"
                fill="#FF4FA3"
                fillOpacity="0.22"
                stroke="#FFB6D9"
                strokeWidth="2.5"
              />
              <circle cx="29" cy="29" r="3" fill="#FFFFFF" opacity="0.8" />
            </svg>
            <span className="mt-2 text-xs text-white/75">VelvetLove</span>
          </div>
        </div>

        <p className="text-xs text-white/50">Vector silhouettes tuned for dark &amp; light chat themes</p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#24112F] via-[#110C18] to-[#09070D] p-6">
      <div className="flex items-center justify-between text-[11px] tracking-wider text-white/55">
        <span>Channel Identity Concept</span>
        <Tv className="h-4 w-4 text-[#FF4FA3]" />
      </div>

      {/* Offline Banner Architectural Mockup */}
      <div className="my-4 rounded-xl border border-[#FF4FA3]/30 bg-[#09070D]/90 p-5">
        <p className="text-[11px] tracking-[0.22em] text-[#FFB6D9]">OFFLINE SLATE CONCEPT</p>
        <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
          LUMINA STUDIO
        </p>
        <p className="mt-1 text-xs text-white/60">
          Creative Streams · Digital Illustration · Gaming Nights
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-[11px] text-white/70">
          <span>About Panel</span>
          <span>Schedule Panel</span>
          <span>Socials Panel</span>
        </div>
      </div>

      <p className="text-xs text-white/50">Cohesive banner, profile, and panel hierarchy</p>
    </div>
  );
}

export function PortfolioSection({ onInquireProject }: { onInquireProject: (type: string) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All Projects');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#0D0914] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
              Selected Concept Showcase
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
              My Selected{' '}
              <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                Work.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Curated original studio concepts across gaming identities, streaming visuals, digital
            art, and web design. Each tile below is clearly marked as a studio concept study.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter portfolio concept studies by category"
          className="mt-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#09070D]/80 p-1.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3] ${
                  active
                    ? 'bg-[#FF4FA3] text-[#09070D] font-semibold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Bento / Media-First Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const isFeatured = selectedCategory === 'All Projects' && project.featured;
            const imgFailed = failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActiveProject(project)}
                data-cursor="interactive"
                className={`am-glass am-glass-hover group flex cursor-pointer flex-col overflow-hidden rounded-2xl ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Visual Media Preview */}
                <div
                  className={`relative w-full overflow-hidden bg-[#110C18] ${
                    isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  {project.image && !imgFailed ? (
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.conceptLabel}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : project.interactiveType ? (
                    <InteractiveConceptVisual type={project.interactiveType} />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#24112F] to-[#09070D] p-6 text-center">
                      <Sparkles className="mb-2 h-7 w-7 text-[#FF4FA3]" />
                      <p className="font-display text-base font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}

                  {project.image && !imgFailed && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09070D]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />
                  )}
                </div>

                {/* Card Content — Clean Unboxed Metadata (Zero Pills) */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#FFB6D9]">
                      <span>{project.conceptLabel}</span>
                      <span aria-hidden="true" className="text-white/35">·</span>
                      <span className="text-white/65">{project.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-white transition-colors group-hover:text-[#FFB6D9]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/50">
                      {project.tools.slice(0, 2).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(project);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF4FA3] transition-colors hover:text-[#FFB6D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox / Project Preview Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="am-glass relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#FFB6D9]">
                  <span>{activeProject.conceptLabel}</span>
                  <span aria-hidden="true" className="text-white/35">·</span>
                  <span className="text-white/65">{activeProject.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-[#FF4FA3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large Visual Preview */}
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#09070D]">
              {activeProject.image && !failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[460px] w-full object-cover"
                />
              ) : activeProject.interactiveType ? (
                <div className="min-h-[300px]">
                  <InteractiveConceptVisual type={activeProject.interactiveType} expanded />
                </div>
              ) : null}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {activeProject.extendedNotes}
                </p>
              </div>
              <div className="space-y-3 border-t border-white/10 pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <div>
                  <p className="text-xs text-white/50">Classification</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {activeProject.conceptLabel}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/50">Creative Workflow</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {activeProject.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/80 hover:text-white"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  const category = activeProject.category;
                  setActiveProject(null);
                  onInquireProject(category);
                }}
                className="rounded-lg bg-[#FF4FA3] px-5 py-2 text-sm font-semibold text-[#09070D] hover:bg-[#FFB6D9]"
              >
                Request Custom {activeProject.category}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

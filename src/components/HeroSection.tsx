import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { ParticleField } from './ParticleField';

export function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * -10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#09070D] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Atmospheric pink and electric purple lighting */}
      <ParticleField density={34} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-[#9B5CFF]/15 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 h-[460px] w-[460px] rounded-full bg-[#FF4FA3]/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Two-column balanced hero split */}
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              {/* Quiet Availability Indicator (no pill, no pulsing green dot) */}
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wider text-[#FFB6D9]">
                <span aria-hidden="true" className="text-[#FF4FA3]">✦</span>
                <span>Available for creative projects</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white/70">New Jersey, USA</span>
              </div>

              {/* 3D Metallic Monogram Lockup + Name */}
              <div className="mb-5 flex items-center gap-4">
                <span className="am-metallic-3d font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  AM
                </span>
                <span className="h-6 w-px bg-white/15" aria-hidden="true" />
                <span className="font-display text-xs font-semibold tracking-[0.26em] text-white/85 sm:text-sm">
                  ANNABELLA MILES
                </span>
              </div>

              {/* Main Hero Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.75rem]"
              >
                Creating Worlds{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Beyond Imagination.
                </span>
              </motion.h1>

              {/* Professional Discipline Line */}
              <p className="mt-6 text-sm font-medium tracking-wide text-[#FF4FA3] sm:text-base">
                Digital Artist · CG Designer · Creative Brand Designer · Web Designer
              </p>

              {/* Supporting Text */}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                I&apos;m Anna — a digital artist and creative designer crafting distinctive visual
                identities, immersive gaming graphics, and extraordinary digital experiences.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF4FA3] px-6 py-3 text-sm font-semibold text-[#09070D] whitespace-nowrap transition-all duration-200 hover:bg-[#FFB6D9] hover:shadow-[0_12px_32px_-8px_rgba(255,79,163,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB6D9]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:border-[#FF4FA3]/60 hover:bg-[#24112F]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
              >
                <span>Let&apos;s Create Together</span>
              </a>
            </div>
          </div>

          {/* Right Character Visual Column */}
          <div className="lg:col-span-5">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#110C18] sm:h-[540px] lg:h-full lg:min-h-[560px]"
            >
              <div
                className="h-full w-full transition-transform duration-200 ease-out"
                style={{
                  transform: `perspective(900px) rotateY(${tilt.x * 0.55}deg) rotateX(${tilt.y * 0.55}deg) scale(1.02)`,
                }}
              >
                {!imgError ? (
                  <img
                    src="/src/assets/images/hero_anime_artist_1796395372371.jpg"
                    alt="Annabella Miles futuristic anime-inspired digital artist character illustration"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#24112F] via-[#110C18] to-[#09070D] p-8 text-center">
                    <Sparkles className="mb-3 h-8 w-8 text-[#FF4FA3]" />
                    <p className="font-display text-lg font-semibold text-white">
                      AM Studio Digital Persona
                    </p>
                    <p className="mt-1 text-sm text-white/60">Character Showcase</p>
                  </div>
                )}
              </div>

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09070D] via-[#09070D]/15 to-transparent"
              />

              {/* Subtle Gaming HUD Corner Brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#FF4FA3]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#9B5CFF]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-[#9B5CFF]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-[#FF4FA3]/70"
              />

              {/* Floating Gaming HUD Motif Element (Clean Glass, No Pills) */}
              <div className="animate-am-hud pointer-events-none absolute right-5 top-5 hidden rounded-xl border border-white/15 bg-[#09070D]/75 px-3.5 py-2.5 backdrop-blur-md sm:block">
                <p className="text-[11px] font-medium tracking-wider text-[#FFB6D9]">
                  AM Studio Universe
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  Character Art · Visual Direction
                </p>
              </div>

              {/* Bottom Caption */}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#FFB6D9]">
                    Personal Digital Avatar Concept
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    Turning Creative Ideas Into Visual Experiences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Overview Strip Below Split */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#09070D] px-6 py-5">
            <p className="text-xs text-white/55">Creative Brand</p>
            <p className="mt-1 font-display text-base font-semibold text-white">AM Studio</p>
          </div>
          <div className="bg-[#09070D] px-6 py-5">
            <p className="text-xs text-white/55">Experience</p>
            <p className="mt-1 font-display text-base font-semibold tabular-nums text-white">
              4+ Years in Digital Design
            </p>
          </div>
          <div className="bg-[#09070D] px-6 py-5">
            <p className="text-xs text-white/55">Core Craft</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Gaming, Streaming &amp; Web
            </p>
          </div>
          <div className="bg-[#09070D] px-6 py-5">
            <p className="text-xs text-white/55">Studio Location</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              New Jersey, USA
            </p>
          </div>
        </div>

        {/* Subtle Scroll-Down Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#avatar"
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-widest text-white/55 transition-colors hover:text-[#FFB6D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

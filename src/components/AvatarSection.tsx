import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, X, ArrowUpRight } from 'lucide-react';
import { ParticleField } from './ParticleField';

type AuraMode = 'studio' | 'gaming' | 'neon';

const AURA_CONFIG: Record<
  AuraMode,
  { label: string; glowClass: string; caption: string }
> = {
  studio: {
    label: 'Studio Mode',
    glowClass: 'from-[#FF4FA3]/25 via-[#9B5CFF]/15 to-transparent',
    caption: 'Calm creative focus — sketching concepts and layered illustrations.',
  },
  gaming: {
    label: 'Gaming Mode',
    glowClass: 'from-[#9B5CFF]/30 via-[#FF4FA3]/20 to-transparent',
    caption: 'High-contrast headset lighting tuned for live interactive streams.',
  },
  neon: {
    label: 'Rose Bloom',
    glowClass: 'from-[#FFB6D9]/25 via-[#FF4FA3]/25 to-transparent',
    caption: 'Soft feminine blush atmosphere with subtle rim illumination.',
  },
};

export function AvatarSection() {
  const [aura, setAura] = useState<AuraMode>('studio');
  const [modalOpen, setModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="avatar"
      className="relative overflow-hidden border-t border-white/10 bg-[#0D0914] py-20 lg:py-28"
    >
      <ParticleField density={26} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Character Concept Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#110C18] sm:h-[540px] lg:h-full lg:min-h-[560px]">
              {/* Ambient aura backdrop */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-radial transition-opacity duration-500 ${AURA_CONFIG[aura].glowClass}`}
              />

              <div className="animate-am-breathe h-full w-full">
                {!imgError ? (
                  <img
                    src="/src/assets/images/avatar_vtuber_concept_1796395373005.jpg"
                    alt="Annabella Miles personal anime-inspired digital avatar concept sheet"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#24112F] to-[#09070D] p-8 text-center">
                    <Sparkles className="mb-3 h-8 w-8 text-[#FF4FA3]" />
                    <p className="font-display text-lg font-semibold text-white">
                      Personal Digital Avatar Concept
                    </p>
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09070D] via-transparent to-transparent"
              />

              {/* Subtle Interactive Aura Selector */}
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3 rounded-xl border border-white/15 bg-[#09070D]/80 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-white/75">
                  {AURA_CONFIG[aura].caption}
                </p>
                <div className="flex shrink-0 items-center gap-1 rounded-lg bg-white/5 p-1">
                  {(Object.keys(AURA_CONFIG) as AuraMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAura(mode)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        aura === mode
                          ? 'bg-[#FF4FA3] text-[#09070D]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {AURA_CONFIG[mode].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                Personal Digital Avatar Concept
              </p>

              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                Meet My{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Digital Side.
                </span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
                Creativity has no limits. Meet the virtual personality that represents my artistic
                imagination, digital universe, and love for gaming-inspired creativity.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                Conceived as my personal mascot and visual alter ego across AM Studio, this
                character pairs flowing layered hair, tailored pink-violet-and-obsidian attire,
                and custom gaming headset hardware into an expressive anime-inspired identity.
              </p>

              {/* Character Concept Highlights (Clean Unboxed List) */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-white/10 py-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-white/50">Visual Palette</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Obsidian Black · Hot Pink · Electric Violet
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/50">Character Concept</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Personal Mascot · Anime-Inspired 3D Study
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/50">Signature Gear</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Custom Headset · Luminous Digital Stylus
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/50">Concept Note</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Original Personal Avatar Exploration
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF4FA3] px-6 py-3 text-sm font-semibold text-[#09070D] whitespace-nowrap transition-all duration-200 hover:bg-[#FFB6D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB6D9]"
                >
                  <span>Explore My VTuber World</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FFB6D9] hover:decoration-[#FF4FA3]"
                >
                  See VTuber Art Concepts
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Character Concept Lore Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vtuber-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="am-glass relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#FFB6D9]">
                  Character Concept Dossier
                </p>
                <h3
                  id="vtuber-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  AM Studio Digital Avatar Concept
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close character concept modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-[#FF4FA3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/75 sm:text-base">
              <p>
                Designed as the creative mascot for Annabella Miles, this personal digital avatar
                concept blends luxury dark streetwear with glowing pink-and-violet gaming
                accessories.
              </p>
              <p>
                Rather than representing a pre-packaged commercial VTuber asset, this character serves
                as a living creative direction study — demonstrating silhouette clarity, expressive
                facial framing, hair motion potential, and custom color harmony for creators looking
                to commission their own bespoke 2D or character concept art.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs text-white/50">Custom Commission Path</p>
                <p className="mt-1 text-sm font-medium text-white">
                  2D Character Concept · Turnaround Sheets · Avatar Illustrations
                </p>
              </div>
              <div>
                <p className="text-xs text-white/50">Mood &amp; Personality</p>
                <p className="mt-1 text-sm font-medium text-white">
                  Artistic · Confident · Gaming-Inspired
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/80 hover:text-white"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setModalOpen(false)}
                className="rounded-lg bg-[#FF4FA3] px-5 py-2 text-sm font-semibold text-[#09070D] hover:bg-[#FFB6D9]"
              >
                Commission a Custom Avatar Concept
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

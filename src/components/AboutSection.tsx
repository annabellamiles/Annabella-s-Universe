import { motion } from 'motion/react';

const STUDIO_PILLARS = [
  {
    value: '4+',
    label: 'Years of Creative Experience',
    detail: 'Exploring and crafting custom digital visuals across gaming and brand design.',
  },
  {
    value: '100%',
    label: 'Custom Creative Approach',
    detail: 'Every concept is drawn and composed from scratch — never recycled templates.',
  },
  {
    value: 'Multiple',
    label: 'Creative Disciplines',
    detail: 'Graphic design, character art, Twitch systems, CG compositions, and web UI.',
  },
  {
    value: 'Unlimited',
    label: 'Imagination',
    detail: 'Bold visual storytelling tailored to the personality behind every creator.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#09070D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Intro Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
              About Annabella Miles · New Jersey, USA
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Behind The{' '}
              <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                Creative Mind.
              </span>
            </h2>

            <p className="mt-6 font-display text-lg font-semibold leading-snug text-white/90">
              Turning Creative Ideas Into Visual Experiences.
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-white/75 lg:col-span-7 sm:text-lg">
            <p>
              Hey, I&apos;m Annabella Miles — a passionate digital artist and creative designer
              based in New Jersey, USA, who transforms imagination into powerful visual
              experiences. What started as a creative passion gradually became my professional
              journey.
            </p>
            <p>
              For over four years, I&apos;ve been exploring the digital creative industry,
              developing unique visual concepts and transforming ideas into custom designs — from
              original gaming identities and streaming visuals to digital illustrations and modern
              web experiences.
            </p>
            <p>
              I believe every brand, streamer, and creator deserves an identity that feels
              personal, original, and memorable. My creative process focuses on originality,
              attention to detail, and creating visuals that connect with the personality and
              vision behind every project.
            </p>
          </div>
        </div>

        {/* 4 Verified Studio Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="am-glass am-glass-hover rounded-2xl p-6"
            >
              <p className="font-display text-3xl font-bold tabular-nums text-[#FF4FA3] sm:text-4xl">
                {pillar.value}
              </p>
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                {pillar.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Section Marquee Ribbon */}
      <div className="mt-20 overflow-hidden border-y border-white/10 bg-[#110C18]/70 py-3.5">
        <div className="animate-am-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.22em] text-white/55">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>DIGITAL ART</span>
              <span aria-hidden="true" className="text-[#FF4FA3]">✦</span>
              <span>GAMING IDENTITIES</span>
              <span aria-hidden="true" className="text-[#9B5CFF]">✦</span>
              <span>TWITCH BRANDING</span>
              <span aria-hidden="true" className="text-[#FF4FA3]">✦</span>
              <span>VTUBER CONCEPTS</span>
              <span aria-hidden="true" className="text-[#9B5CFF]">✦</span>
              <span>WEB EXPERIENCES</span>
              <span aria-hidden="true" className="text-[#FF4FA3]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

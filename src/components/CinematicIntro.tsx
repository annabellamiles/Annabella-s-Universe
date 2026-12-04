import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticleField } from './ParticleField';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'particles' | 'monogram' | 'name' | 'exit'>('particles');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('monogram'), 380);
    const t2 = window.setTimeout(() => setPhase('name'), 1250);
    const t3 = window.setTimeout(() => setPhase('exit'), 2550);
    const t4 = window.setTimeout(() => onComplete(), 3150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="cinematic-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'exit' ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#09070D]"
        role="dialog"
        aria-label="AM Studio opening sequence"
      >
        <ParticleField density={54} />

        {/* Soft ambient violet & pink glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#9B5CFF]/15 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[#FF4FA3]/15 blur-[110px]"
        />

        {/* Neon light streak */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-transparent via-[#FF4FA3]/35 to-transparent blur-md animate-am-streak"
        />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          {/* 3D Metallic Pink AM Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 14 }}
            animate={
              phase === 'particles'
                ? { opacity: 0, scale: 0.84, y: 14 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="select-none"
          >
            <span className="am-metallic-3d font-display text-7xl font-bold tracking-tight sm:text-8xl md:text-9xl">
              AM
            </span>
          </motion.div>

          {/* Name reveal */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={
              phase === 'name' || phase === 'exit'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex flex-col items-center gap-2"
          >
            <p className="font-display text-lg font-semibold tracking-[0.28em] text-white sm:text-xl">
              ANNABELLA MILES
            </p>
            <p className="text-xs tracking-[0.22em] text-[#FFB6D9]/80">
              AM STUDIO · NEW JERSEY
            </p>
          </motion.div>
        </div>

        {/* Immediate skip control */}
        <button
          type="button"
          onClick={onComplete}
          className="absolute bottom-8 right-8 z-20 px-4 py-2 text-xs font-medium tracking-wide text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
        >
          Skip intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

import { SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09070D] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="am-metallic-3d font-display text-2xl font-bold tracking-tight">
                AM
              </span>
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-white">
                ANNABELLA MILES
              </span>
            </div>
            <p className="mt-2 text-xs font-medium tracking-[0.18em] text-[#FFB6D9]">
              AM STUDIO · USA
            </p>
            <p className="mt-4 font-display text-sm font-medium tracking-wide text-white/80">
              Designed with imagination. Created with passion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/60">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="transition-colors hover:text-[#FFB6D9]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Annabella Miles · AM Studio. All rights reserved.</p>
          <p>Digital Art · CG Design · Creative Branding · Web Developer · Web Design</p>
        </div>
      </div>
    </footer>
  );
}

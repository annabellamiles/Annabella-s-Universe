import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { PenTool, Tv, Sparkles, User, Box, Globe, ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

const ICON_MAP = {
  pen: PenTool,
  tv: Tv,
  sparkles: Sparkles,
  user: User,
  box: Box,
  globe: Globe,
};

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceCard({
  service,
  index,
  onSelectService,
}: {
  service: ServiceItem;
  index: number;
  onSelectService: (serviceTitle: string) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = ICON_MAP[service.iconName];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * -8 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
      }}
      className="am-glass am-glass-hover flex h-full flex-col justify-between rounded-2xl p-7 transition-transform duration-200 ease-out"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-display text-sm font-semibold tabular-nums tracking-wider text-[#FF4FA3]">
            {service.number}.
          </span>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#24112F]/60 text-[#FFB6D9]">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">
          {service.title}
        </h3>
        <p className="mt-1.5 text-sm text-white/60">{service.subtitle}</p>

        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/80">
          {service.items.map((item) => (
            <li key={item} className="flex items-baseline gap-2.5">
              <span aria-hidden="true" className="text-xs text-[#FF4FA3]">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-2">
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#FFB6D9] transition-colors hover:text-[#FF4FA3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
        >
          <span>Inquire about {service.title}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-[#09070D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
              Creative Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
              My Creative{' '}
              <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                Services.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Bespoke visual systems built from the ground up for streamers, gamers, digital
            creators, and modern personal brands.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

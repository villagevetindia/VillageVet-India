import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Cpu,
  Feather,
  Handshake,
  MapPin,
  Package,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type { ServiceItem } from '../data/content';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  className?: string;
}

const ICON_MAP = {
  stethoscope: Stethoscope,
  package: Package,
  handshake: Handshake,
  feather: Feather,
  shield: ShieldCheck,
  mapPin: MapPin,
  cpu: Cpu,
  bookOpen: BookOpen,
} as const;

export function ServiceCard({
  service,
  index = 0,
  className = '',
}: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = ICON_MAP[service.iconKey];
  const isGold = service.accent === 'gold';
  const isAiService = service.iconKey === 'cpu';
  const isStoreLocator = service.iconKey === 'mapPin';

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      whileHover={{
        y: -5,
        transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{
        duration: 0.32,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md sm:p-7 ${className}`}
    >
      {/* Subtle Top Color Rule that expands cleanly on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-6 top-0 h-[2.5px] origin-left scale-x-[0.32] rounded-b-full transition-transform duration-300 ease-out group-hover:scale-x-100 ${
          isGold ? 'bg-[#F5B81A]' : 'bg-[#B55317]'
        }`}
      />

      {/* Oversized Corner Number Watermark: shifts upward & turns warm gold (#F5B81A) on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-4 select-none font-[Outfit] text-5xl font-extrabold leading-none tracking-tight tabular-nums text-[#E6DDD0] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:text-[#F5B81A] sm:text-6xl"
      >
        {service.number}
      </span>

      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative flex h-12 w-12 items-center justify-center">
            {/* Subtle low-opacity pulse ring exclusively for AI-Powered Farmer Assistance (#07) */}
            {isAiService && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl bg-[#F5B81A]/35 animate-ping [animation-duration:2.6s]"
              />
            )}

            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200 ${
                isGold
                  ? 'bg-[#F5B81A]/18 text-[#421704] group-hover:bg-[#F5B81A]/30'
                  : 'bg-[#B55317]/12 text-[#B55317] group-hover:bg-[#B55317]/20'
              }`}
            >
              {isStoreLocator ? (
                /* Single gentle bounce on hover for Nearby Store Locator (#06) */
                <motion.span
                  animate={
                    isHovered
                      ? { y: [0, -6, 0, -2.5, 0] }
                      : { y: 0 }
                  }
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <Icon
                  className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>

          <span className="sr-only">Service {service.number}</span>
        </div>

        <h3 className="mt-5 pr-16 font-[Outfit] text-xl font-bold tracking-tight text-[#421704] transition-colors duration-150 group-hover:text-[#B55317]">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#421704]/75 sm:text-[15px]">
          {service.description}
        </p>
      </div>
    </motion.article>
  );
}

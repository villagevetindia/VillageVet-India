import { motion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Network,
  Smartphone,
  Stethoscope,
  Store,
  Target,
} from 'lucide-react';
import {
  DIFFERENTIATORS,
  FOUNDER_PROFILES,
  STORY_PARAGRAPHS,
} from '../data/content';
import type { AppRoute } from '../utils/router';

interface OurStoryPageProps {
  onNavigate: (route: AppRoute) => void;
}

const DIFFERENTIATOR_ICONS = {
  heartHandshake: HeartHandshake,
  stethoscope: Stethoscope,
  store: Store,
  smartphone: Smartphone,
  network: Network,
} as const;

const MISSION_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const ACCENT_BAR_VARIANTS = {
  hidden: { scaleX: 0 },
  visible: (delay: number) => ({
    scaleX: 1,
    transition: {
      duration: 0.65,
      delay: delay + 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#421704]/10 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold text-[#B55317]">Our Story</p>
            <h1 className="mt-3 font-[Outfit] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#421704]">
              About VillageVet India
            </h1>
            <p className="mt-4 font-[Outfit] text-xl font-semibold text-[#B55317] sm:text-2xl">
              Empowering Farmers. Strengthening Livestock. Building a Better
              Future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story & Editorial Visual */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            {STORY_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={`max-w-[68ch] leading-relaxed ${
                  idx === 0
                    ? 'text-lg font-medium text-[#421704]'
                    : 'text-base text-[#421704]/80'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF]">
              <img
                src="/src/assets/images/article_monsoon_cattle_1797327034966.jpg"
                alt="Healthy Indian Gir dairy cattle in a sunlit rural shelter"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#421704]/10 bg-[#FDFBF7] px-6 py-4">
                <p className="font-[Outfit] text-sm font-bold text-[#421704]">
                  Rooted in Rural India
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#421704]/70">
                  Designed for smallholder dairy families, commercial poultry
                  farms, goat rearers, and local veterinary stores alike.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#421704]/10 bg-[#F5EFE6]/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <motion.article
              variants={MISSION_CARD_VARIANTS}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              whileHover={{
                y: -5,
                transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md sm:p-9"
            >
              <motion.div
                aria-hidden="true"
                variants={ACCENT_BAR_VARIANTS}
                custom={0}
                className="absolute inset-x-0 top-0 h-1 origin-center bg-[#F5B81A]"
              />
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B81A]/20 text-[#421704] transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#F5B81A]/35">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-[Outfit] text-2xl font-bold tracking-tight text-[#421704]">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#421704]/80">
                To empower farmers by making veterinary healthcare, livestock
                products, professional guidance and essential farming services
                accessible, affordable and convenient through technology.
              </p>
            </motion.article>

            <motion.article
              variants={MISSION_CARD_VARIANTS}
              custom={0.08}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              whileHover={{
                y: -5,
                transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md sm:p-9"
            >
              <motion.div
                aria-hidden="true"
                variants={ACCENT_BAR_VARIANTS}
                custom={0.08}
                className="absolute inset-x-0 top-0 h-1 origin-center bg-[#B55317]"
              />
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B55317]/12 text-[#B55317] transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#B55317]/22">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-[Outfit] text-2xl font-bold tracking-tight text-[#421704]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#421704]/80">
                To become a trusted and comprehensive digital ecosystem for
                India&apos;s livestock and poultry sector, contributing to
                healthier animals, stronger farming communities and sustainable
                rural development.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* What Makes Us Different? */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#B55317]">Why VillageVet</p>
          <h2 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#421704] sm:text-4xl">
            What Makes Us Different?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFFERENTIATOR_ICONS[item.iconKey];
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md sm:p-7 ${spanClass}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 group-hover:rotate-6 ${
                      idx % 2 === 0
                        ? 'bg-[#F5B81A]/18 text-[#421704] group-hover:bg-[#F5B81A]/35'
                        : 'bg-[#B55317]/12 text-[#B55317] group-hover:bg-[#B55317]/22'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-[Outfit] text-sm font-bold tabular-nums text-[#421704]/40 transition-colors group-hover:text-[#B55317]">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-[Outfit] text-xl font-bold tracking-tight text-[#421704] transition-colors duration-150 group-hover:text-[#B55317]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#421704]/75 sm:text-[15px]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Dedicated Founders & Vision Section */}
      <section className="border-t border-[#421704]/10 bg-[#F5EFE6]/55">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B55317]">
              Leadership &amp; Stewardship
            </p>
            <h2 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#421704] sm:text-4xl">
              Our Founders &amp; Vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#421704]/75">
              VillageVet India was founded on a straightforward conviction:
              every livestock family deserves dependable veterinary guidance and
              fair access to modern farm solutions—no matter how remote their
              village.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOUNDER_PROFILES.map((founder, idx) => (
              <motion.article
                key={founder.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-7 transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-[Outfit] text-lg font-bold transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${
                      idx === 0
                        ? 'bg-[#421704] text-[#F5B81A]'
                        : 'bg-[#B55317] text-[#FDFBF7]'
                    }`}
                  >
                    {founder.initials}
                  </div>
                  <div>
                    <h3 className="font-[Outfit] text-xl font-bold text-[#421704]">
                      {founder.name}
                    </h3>
                    <p className="text-sm font-medium text-[#B55317]">
                      {founder.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#421704]/60">
                  Focus · {founder.focus}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#421704]/80 sm:text-[15px]">
                  {founder.note}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-7xl rounded-3xl bg-[#421704] px-6 py-12 text-[#FDFBF7] sm:px-12 sm:py-14"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-[Outfit] text-2xl font-bold tracking-tight text-[#F5B81A] sm:text-3xl">
                VillageVet India – Growing Together, Caring Together.
              </h2>
              <p className="mt-4 text-base leading-relaxed tracking-[0.01em] text-[#FDFBF7]/85">
                We believe that when farmers grow, the entire agricultural
                ecosystem grows. Our journey is driven by a commitment to
                innovation, trust and the welfare of farming communities.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onNavigate('/services')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B81A] px-6 py-3 text-sm font-bold text-[#421704] transition-colors hover:bg-[#E09F0D]"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

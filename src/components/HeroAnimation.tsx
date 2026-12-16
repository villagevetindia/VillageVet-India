import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { AppRoute } from '../utils/router';

interface HeroAnimationProps {
  onNavigate: (route: AppRoute) => void;
}

const HERO_VIDEO_PATH =
  '/assets/aistudio/gemini_generated_video_ce95e878_clean_5d5caea5.mp4';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function HeroAnimation({ onNavigate }: HeroAnimationProps) {
  return (
    <section className="relative flex min-h-[540px] items-center overflow-hidden border-b border-[#421704]/10 bg-[#FDF3E1] md:min-h-[600px] lg:h-[clamp(600px,46vw,780px)]">
      {/* Full-Bleed Looping Hero Background Video Covering Entire Hero Section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <video
          src={HERO_VIDEO_PATH}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-[74%_56%] md:object-[right_58%]"
        />

        {/* Mobile Readable Warm Cream Scrim */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(253, 251, 247, 0.90) 0%, rgba(253, 251, 247, 0.78) 58%, rgba(253, 251, 247, 0.56) 100%)',
          }}
        />

        {/* Desktop Narrow Left-Only Scrim — crisp text on left, vivid unwashed animals on right */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(253, 251, 247, 0.86) 0%, rgba(253, 251, 247, 0.68) 24%, rgba(253, 251, 247, 0.18) 38%, rgba(253, 251, 247, 0) 48%)',
          }}
        />

        {/* Subtle Bottom Edge Blend into Page Canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{
            background:
              'linear-gradient(180deg, rgba(253, 251, 247, 0) 0%, rgba(253, 251, 247, 0.75) 100%)',
          }}
        />
      </div>

      {/* Foreground Content Shifted Cleanly Left Into Open Space Beside Animals */}
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 py-14 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 lg:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[470px] xl:max-w-[500px] 2xl:max-w-[540px]"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm font-semibold tracking-normal text-[#B55317]"
          >
            Indian Agri-Tech &amp; Animal Healthcare Ecosystem
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-4 font-[Outfit] text-[clamp(2.15rem,3.35vw,3.3rem)] font-bold leading-[1.08] tracking-tight text-[#421704]"
          >
            Empowering <span className="text-[#B55317]">Farmers</span>.{' '}
            <span className="text-[#B55317]">Strengthening</span> Livestock.
            Building a Better <span className="text-[#B55317]">Future</span>.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-[440px] text-base leading-relaxed text-[#421704]/85 sm:text-lg"
          >
            India&apos;s connected agri-tech and animal healthcare
            ecosystem—bridging farmers, veterinary services, quality livestock
            products, and smart digital solutions.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onNavigate('/services')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B81A] px-6 py-3 text-sm font-bold text-[#421704] shadow-xs transition-colors duration-150 hover:bg-[#E09F0D] sm:text-base"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onNavigate('/our-story')}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#421704]/20 bg-[#FFFFFF]/90 px-6 py-3 text-sm font-semibold text-[#421704] backdrop-blur-xs transition-colors duration-150 hover:border-[#B55317] hover:bg-[#F5EFE6] sm:text-base"
            >
              <span>Our Story</span>
            </motion.button>
          </motion.div>

          {/* Quiet Unboxed Ecosystem Coverage Line */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-[#421704]/15 pt-5 text-xs font-semibold text-[#421704]/75 sm:text-sm"
          >
            <span>Dairy &amp; Cattle</span>
            <span aria-hidden="true" className="text-[#B55317]">
              ·
            </span>
            <span>Poultry Farming</span>
            <span aria-hidden="true" className="text-[#B55317]">
              ·
            </span>
            <span>Goat &amp; Sheep</span>
            <span aria-hidden="true" className="text-[#B55317]">
              ·
            </span>
            <span>Veterinary &amp; Digital Support</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HeroAnimation } from '../components/HeroAnimation';
import { ServiceCard } from '../components/ServiceCard';
import { ArticleCard } from '../components/ArticleCard';
import { ALL_SERVICES, ECOSYSTEM_HIGHLIGHTS } from '../data/content';
import {
  AWARENESS_ARTICLES,
  getFeaturedArticles,
  type AwarenessArticle,
} from '../utils/articles';
import type { AppRoute } from '../utils/router';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectArticle: (article: AwarenessArticle) => void;
}

export function HomePage({ onNavigate, onSelectArticle }: HomePageProps) {
  const previewServices = ALL_SERVICES.slice(0, 4);
  const featuredArticles = getFeaturedArticles(AWARENESS_ARTICLES, 2);

  return (
    <div>
      {/* 1. Animated Hero Section */}
      <HeroAnimation onNavigate={onNavigate} />

      {/* 2. Quick Ecosystem Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#B55317]">
              Integrated Rural Ecosystem
            </p>
            <h2 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#421704] sm:text-4xl">
              Built Around Every Stage of Livestock Care
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#421704]/75">
            Four connected pillars bringing veterinary support, trusted inputs,
            trade access, and smart digital assistance together for Indian farms.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_HIGHLIGHTS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -5 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#F5B81A] hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className={`mb-5 h-1 w-10 origin-left rounded-full transition-transform duration-300 ease-out group-hover:scale-x-150 ${
                  pillar.accent === 'gold' ? 'bg-[#F5B81A]' : 'bg-[#B55317]'
                }`}
              />
              <h3 className="font-[Outfit] text-lg font-bold tracking-tight text-[#421704] transition-colors duration-150 group-hover:text-[#B55317]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#421704]/75">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. About Snippet */}
      <section className="border-y border-[#421704]/10 bg-[#F5EFE6]/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="group overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] lg:col-span-5"
            >
              <img
                src="/src/assets/images/article_digital_farm_tech_1797327035809.jpg"
                alt="Indian livestock farmer and veterinarian discussing cattle health records outdoors"
                referrerPolicy="no-referrer"
                className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#B55317]">
                About VillageVet India
              </p>
              <h2 className="mt-2 font-[Outfit] text-3xl font-bold leading-tight tracking-tight text-[#421704] sm:text-4xl">
                More Than a Business—It Is the Livelihood of Millions of
                Families
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#421704]/80">
                VillageVet India is an emerging agri-tech and animal healthcare
                platform dedicated to transforming the livestock and poultry
                sector in India. We connect farmers, veterinarians, suppliers,
                and retailers into one integrated ecosystem so daily farm care
                is simpler, faster, and more dependable.
              </p>

              <div className="mt-7">
                <a
                  href="/our-story"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/our-story');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-2 font-[Outfit] text-base font-bold text-[#B55317] transition-colors hover:text-[#943F0E]"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Core Services Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#B55317]">What We Do</p>
            <h2 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#421704] sm:text-4xl">
              Core Livestock &amp; Poultry Services
            </h2>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('/services')}
            className="group inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#421704]/20 bg-[#FFFFFF] px-5 py-2.5 text-sm font-bold text-[#421704] transition-colors hover:border-[#F5B81A] hover:bg-[#F5EFE6]"
          >
            <span>View All 8 Services</span>
            <ArrowRight
              className="h-4 w-4 text-[#B55317] transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {previewServices.map((service, idx) => (
            <ServiceCard key={service.number} service={service} index={idx} />
          ))}
        </div>
      </section>

      {/* 5. Featured Awareness Preview */}
      <section className="border-t border-[#421704]/10 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#B55317]">
                Watch &amp; Learn
              </p>
              <h2 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#421704] sm:text-4xl">
                Latest Farmer Awareness Guides
              </h2>
            </div>

            <a
              href="/watch-and-learn"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/watch-and-learn');
              }}
              className="group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-sm font-bold text-[#B55317] transition-colors hover:text-[#943F0E]"
            >
              <span>Browse All Guides</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredArticles.map((article, idx) => (
              <ArticleCard
                key={article.id}
                article={article}
                onSelect={onSelectArticle}
                index={idx}
                horizontal
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom Dark Espresso CTA Banner */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#421704] px-6 py-12 text-[#FDFBF7] sm:px-10 sm:py-16 lg:px-14"
        >
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, #F5B81A 0%, transparent 70%)',
            }}
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.01em] text-[#F5B81A]">
                Farmers, Veterinarians &amp; Agri-Partners
              </p>
              <h2 className="mt-3 font-[Outfit] text-3xl font-bold leading-tight tracking-tight text-[#FDFBF7] sm:text-4xl">
                Ready to Connect with VillageVet India?
              </h2>
              <p className="mt-4 text-base leading-relaxed tracking-[0.01em] text-[#FDFBF7]/80">
                Join our growing network across India for accessible veterinary
                guidance, reliable livestock &amp; poultry resources, and
                practical rural partnerships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('/contact')}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B81A] px-6 py-3 text-sm font-bold text-[#421704] transition-colors hover:bg-[#E09F0D] sm:text-base"
              >
                <span>Connect With Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

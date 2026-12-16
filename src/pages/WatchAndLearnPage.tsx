import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { YouTubeIcon } from '../components/SocialIcons';
import { CONTACT_DETAILS } from '../data/content';
import {
  AWARENESS_ARTICLES,
  FILTER_CATEGORIES,
  filterArticlesByCategory,
  type AwarenessArticle,
  type FilterCategory,
} from '../utils/articles';

interface WatchAndLearnPageProps {
  onSelectArticle: (article: AwarenessArticle) => void;
}

export function WatchAndLearnPage({ onSelectArticle }: WatchAndLearnPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('All');

  const visibleArticles = filterArticlesByCategory(
    AWARENESS_ARTICLES,
    selectedCategory
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#421704]/10 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold text-[#B55317]">
              Watch &amp; Learn
            </p>
            <h1 className="mt-3 font-[Outfit] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#421704]">
              Knowledge Hub for Smarter Farming
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#421704]/80 sm:text-lg">
              Practical awareness articles, seasonal veterinary guides, and
              educational visuals designed to help Indian farmers protect animal
              health and improve farm productivity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar + Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#421704]/10 pb-6 md:flex-row md:items-center">
          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter awareness guides by topic"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F5EFE6] p-1.5"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-[#421704]'
                      : 'text-[#421704]/70 hover:text-[#421704]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="watch-learn-active-tab"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#FFFFFF] shadow-xs ring-1 ring-[#F5B81A]/60"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.p
            key={visibleArticles.length}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
            className="text-sm font-medium tabular-nums text-[#421704]/65"
          >
            Showing {visibleArticles.length}{' '}
            {visibleArticles.length === 1 ? 'guide' : 'guides'}
          </motion.p>
        </div>

        {/* Articles Grid with Smooth Layout Reflow */}
        <motion.div
          layout
          data-testid="articles-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleArticles.map((article, idx) => (
              <ArticleCard
                key={article.id}
                article={article}
                onSelect={onSelectArticle}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Video Awareness Banner (YouTube Channel) */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#421704] px-6 py-10 text-[#FDFBF7] sm:px-10 sm:py-12 lg:px-14"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:gap-5">
              <motion.div
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5B81A] text-[#421704]"
              >
                <YouTubeIcon className="h-7 w-7" />
              </motion.div>
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-[0.01em] text-[#F5B81A]">
                  Official Video Tutorials &amp; Farmer Episodes
                </p>
                <h2 className="mt-1.5 font-[Outfit] text-2xl font-bold tracking-tight text-[#FDFBF7] sm:text-3xl">
                  Watch Practical Guides on the VillageVet YouTube Channel
                </h2>
                <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-[#FDFBF7]/80 sm:text-base">
                  Subscribe to stay ahead with upcoming video tutorials on
                  seasonal vaccination, poultry biosecurity, dairy nutrition,
                  and everyday livestock management from across rural India.
                </p>
              </div>
            </div>

            <motion.a
              href={CONTACT_DETAILS.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B81A] px-6 py-3 text-sm font-bold text-[#421704] transition-colors hover:bg-[#E09F0D]"
            >
              <span>Visit YouTube Channel</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

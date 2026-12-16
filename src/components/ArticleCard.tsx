import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { AwarenessArticle } from '../utils/articles';

interface ArticleCardProps {
  article: AwarenessArticle;
  onSelect: (article: AwarenessArticle) => void;
  index?: number;
  horizontal?: boolean;
}

export function ArticleCard({
  article,
  onSelect,
  index = 0,
  horizontal = false,
}: ArticleCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 0.96,
        transition: { duration: 0.15, delay: 0 },
      }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex overflow-hidden rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] transition-[border-color,box-shadow] duration-300 hover:border-[#F5B81A] hover:shadow-md hover:ring-1 hover:ring-[#F5B81A]/45 ${
        horizontal ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {/* Image with Zero-Broken-Image Fallback & 400ms Smooth Zoom */}
      <div
        className={`relative overflow-hidden bg-[#F5EFE6] ${
          horizontal
            ? 'aspect-[4/3] w-full shrink-0 sm:aspect-auto sm:w-52 md:w-56'
            : 'aspect-[4/3] w-full'
        }`}
      >
        {!imageError ? (
          <img
            src={article.imageSrc}
            alt={article.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5EFE6] to-[#F5B81A]/20 p-6 text-center">
            <BookOpen
              className="h-8 w-8 text-[#B55317]"
              aria-hidden="true"
            />
            <span className="mt-2 font-[Outfit] text-xs font-semibold text-[#421704]/75">
              {article.category}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Clean Unboxed Metadata (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#421704]/65">
            <span className="font-semibold text-[#B55317]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="mt-2.5 font-[Outfit] text-lg font-bold leading-snug tracking-tight text-[#421704] transition-colors duration-150 group-hover:text-[#B55317] sm:text-xl">
            {article.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#421704]/75">
            {article.summary}
          </p>
        </div>

        <div className="mt-5 pt-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(article)}
            className="group/btn inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-bold text-[#421704] transition-colors hover:text-[#B55317]"
          >
            <span>Read Guide</span>
            <ArrowRight
              className="h-4 w-4 text-[#B55317] transition-transform duration-200 group-hover/btn:translate-x-1.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { AwarenessArticle } from '../utils/articles';
import type { AppRoute } from '../utils/router';

interface ArticleModalProps {
  article: AwarenessArticle | null;
  onClose: () => void;
  onNavigate?: (route: AppRoute) => void;
}

export function ArticleModal({
  article,
  onClose,
  onNavigate,
}: ArticleModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [article?.id]);

  useEffect(() => {
    if (!article) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#421704]/60 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#421704]/15 bg-[#FDFBF7] shadow-2xl"
          >
            {/* Top Modal Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#421704]/10 bg-[#FDFBF7] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#421704]/70">
                <span className="font-semibold text-[#B55317]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#421704]/15 bg-[#FFFFFF] text-[#421704] transition-colors hover:border-[#F5B81A] hover:bg-[#F5EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              <h2
                id="article-modal-title"
                className="font-[Outfit] text-2xl font-bold leading-tight tracking-tight text-[#421704] sm:text-3xl"
              >
                {article.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[#421704]/80">
                {article.summary}
              </p>

              {!imageError && (
                <div className="mt-6 overflow-hidden rounded-xl border border-[#421704]/10 bg-[#F5EFE6]">
                  <img
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}

              {/* Key Takeaway Surface */}
              <div className="mt-6 rounded-xl border border-[#F5B81A]/50 bg-[#F5EFE6] p-5">
                <p className="font-[Outfit] text-xs font-bold tracking-wide text-[#B55317]">
                  Key Farm Takeaway
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#421704] sm:text-base">
                  {article.keyTakeaway}
                </p>
              </div>

              {/* Structured Sections */}
              <div className="mt-7 space-y-6">
                {article.sections.map((section) => (
                  <section key={section.heading}>
                    <h3 className="font-[Outfit] text-lg font-bold text-[#421704]">
                      {section.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#421704]/80 sm:text-[15px]">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>

              {/* Practical Checklist */}
              <div className="mt-8 rounded-xl border border-[#421704]/10 bg-[#FFFFFF] p-5 sm:p-6">
                <h3 className="font-[Outfit] text-base font-bold text-[#421704]">
                  Practical On-Farm Checklist
                </h3>
                <ul className="mt-4 space-y-3">
                  {article.checklist.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#421704]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B55317]"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action Strip */}
            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#421704]/10 bg-[#F5EFE6]/70 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-xs text-[#421704]/75">
                Have questions specific to your herd or flock? Reach out to the
                VillageVet India team.
              </p>
              <div className="flex items-center gap-3">
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('/contact');
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F5B81A] px-4 py-2 text-xs font-bold text-[#421704] transition-colors hover:bg-[#E09F0D] sm:text-sm"
                  >
                    <span>Ask Our Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#421704]/20 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#421704] transition-colors hover:bg-[#F5EFE6] sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

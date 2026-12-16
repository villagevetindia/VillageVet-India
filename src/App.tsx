import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArticleModal } from './components/ArticleModal';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ServicesPage } from './pages/ServicesPage';
import { WatchAndLearnPage } from './pages/WatchAndLearnPage';
import { ContactPage } from './pages/ContactPage';
import {
  getRouteMeta,
  normalizeRoute,
  type AppRoute,
} from './utils/router';
import type { AwarenessArticle } from './utils/articles';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedArticle, setSelectedArticle] =
    useState<AwarenessArticle | null>(null);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const normalized = normalizeRoute(nextRoute);
    if (window.location.pathname !== normalized) {
      window.history.pushState({ route: normalized }, '', normalized);
    }
    setCurrentRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    document.title = meta.pageTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const renderPage = () => {
    switch (currentRoute) {
      case '/our-story':
        return <OurStoryPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/watch-and-learn':
        return <WatchAndLearnPage onSelectArticle={setSelectedArticle} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onSelectArticle={setSelectedArticle}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FDFBF7] text-[#421704]">
        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence
            mode="wait"
            onExitComplete={() =>
              window.scrollTo({ top: 0, behavior: 'instant' })
            }
          >
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />

        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onNavigate={navigate}
        />
      </div>
    </MotionConfig>
  );
}

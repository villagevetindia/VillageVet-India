import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/content';
import { NAV_ROUTES, type AppRoute } from '../utils/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    event.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  const ctaTarget: AppRoute =
    currentRoute === '/services' ? '/contact' : '/services';
  const ctaLabel =
    currentRoute === '/services' ? 'Connect With Us' : 'Explore Services';

  return (
    <header className="sticky top-0 z-40 border-b border-[#421704]/10 bg-[#FDFBF7]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Clean single-line Brand Lockup */}
        <a
          href="/"
          onClick={(event) => handleLinkClick(event, '/')}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1"
        >
          <motion.img
            src={BRAND_ASSETS.logoPath}
            alt="VillageVet India Logo"
            whileHover={{ scale: 1.07, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="font-[Outfit] text-lg font-bold tracking-tight text-[#421704] sm:text-xl">
            VillageVet <span className="text-[#B55317]">India</span>
          </span>
        </a>

        {/* Zone 2: 5 clean single-line text nav links with morphing active pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 lg:flex"
        >
          {NAV_ROUTES.map((route) => {
            const isActive = currentRoute === route.path;
            return (
              <a
                key={route.path}
                href={route.path}
                onClick={(event) => handleLinkClick(event, route.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'text-[#421704]'
                    : 'text-[#421704]/70 hover:text-[#B55317]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#F5B81A]/22 ring-1 ring-[#F5B81A]/55"
                  />
                )}
                <span className="relative z-10">{route.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate(ctaTarget)}
            className="group hidden whitespace-nowrap shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#F5B81A] px-5 py-2.5 text-sm font-bold text-[#421704] shadow-xs transition-colors duration-150 hover:bg-[#E09F0D] lg:inline-flex"
          >
            <span>{ctaLabel}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:translate-x-1"
            >
              →
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#421704]/15 bg-[#FFFFFF] text-[#421704] transition-colors hover:border-[#F5B81A] hover:bg-[#F5EFE6] lg:hidden"
          >
            <motion.span
              key={mobileOpen ? 'close' : 'open'}
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="inline-flex"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Razor-Thin 2px Scroll-Progress Hairline in #F5B81A */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none h-[2px] w-full origin-left bg-[#F5B81A]"
      />

      {/* Smooth Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#421704]/10 bg-[#FDFBF7] px-4 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ROUTES.map((route, idx) => {
                const isActive = currentRoute === route.path;
                return (
                  <motion.a
                    key={route.path}
                    href={route.path}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: idx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={(event) => handleLinkClick(event, route.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F5EFE6] text-[#421704]'
                        : 'text-[#421704]/80 hover:bg-[#F5EFE6]/60 hover:text-[#421704]'
                    }`}
                  >
                    <span>{route.label}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#B55317]">
                        Current
                      </span>
                    )}
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-[#421704]/10 pt-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onNavigate(ctaTarget);
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F5B81A] px-5 py-3 text-sm font-bold text-[#421704] transition-colors hover:bg-[#E09F0D]"
              >
                {ctaLabel}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

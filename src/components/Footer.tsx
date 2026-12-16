import { motion } from 'motion/react';
import { Mail, Phone } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_DETAILS } from '../data/content';
import { NAV_ROUTES, type AppRoute } from '../utils/router';
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-[#421704]/10 bg-[#F5EFE6] text-[#421704]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(event) => handleLinkClick(event, '/')}
              className="group inline-flex items-center gap-3 rounded-lg"
            >
              <motion.img
                src={BRAND_ASSETS.logoPath}
                alt="VillageVet India Logo"
                whileHover={{ scale: 1.07, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="h-11 w-auto object-contain"
              />
              <span className="font-[Outfit] text-xl font-bold tracking-tight text-[#421704] transition-colors group-hover:text-[#B55317]">
                {BRAND_ASSETS.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#421704]/75">
              India&apos;s connected agri-tech and animal healthcare ecosystem—bridging
              farmers, veterinary services, quality livestock products, and smart
              digital solutions across rural India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <motion.a
                href={CONTACT_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join VillageVet India WhatsApp Channel"
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#421704]/15 bg-[#FDFBF7] text-[#421704] transition-colors duration-150 hover:border-[#F5B81A] hover:text-[#B55317]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </motion.a>
              <motion.a
                href={CONTACT_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow VillageVet India on Instagram"
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#421704]/15 bg-[#FDFBF7] text-[#421704] transition-colors duration-150 hover:border-[#F5B81A] hover:text-[#B55317]"
              >
                <InstagramIcon className="h-5 w-5" />
              </motion.a>
              <motion.a
                href={CONTACT_DETAILS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to VillageVet India on YouTube"
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#421704]/15 bg-[#FDFBF7] text-[#421704] transition-colors duration-150 hover:border-[#F5B81A] hover:text-[#B55317]"
              >
                <YouTubeIcon className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="font-[Outfit] text-sm font-bold tracking-tight text-[#421704]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <motion.a
                    href={route.path}
                    onClick={(event) => handleLinkClick(event, route.path)}
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.14 }}
                    className="inline-block text-sm font-medium text-[#421704]/75 transition-colors hover:text-[#B55317]"
                  >
                    {route.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h2 className="font-[Outfit] text-sm font-bold tracking-tight text-[#421704]">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-[#421704] transition-colors hover:text-[#B55317]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B55317]" aria-hidden="true" />
                  <span className="tabular-nums">{CONTACT_DETAILS.phoneDisplay}</span>
                </a>
                <p className="mt-0.5 pl-6.5 text-xs text-[#421704]/65">
                  Farmer &amp; Partner Helpline
                </p>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.emailHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-[#421704] transition-colors hover:text-[#B55317]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B55317]" aria-hidden="true" />
                  <span>{CONTACT_DETAILS.email}</span>
                </a>
                <p className="mt-0.5 pl-6.5 text-xs text-[#421704]/65">
                  Inquiries, Partnerships &amp; Veterinary Network
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#421704]/10 pt-6 text-xs text-[#421704]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} VillageVet India. All rights reserved.
          </p>
          <p className="font-medium text-[#421704]/75">
            Growing Together, Caring Together.
          </p>
        </div>
      </div>
    </footer>
  );
}

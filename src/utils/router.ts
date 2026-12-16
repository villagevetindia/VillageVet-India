export type AppRoute =
  | '/'
  | '/our-story'
  | '/services'
  | '/watch-and-learn'
  | '/contact';

export interface RouteMeta {
  path: AppRoute;
  label: string;
  pageTitle: string;
  description: string;
}

export const NAV_ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    pageTitle: 'VillageVet India — Empowering Farmers. Strengthening Livestock.',
    description:
      "India's connected agri-tech and animal healthcare ecosystem—bridging farmers, veterinary services, quality livestock products, and smart digital solutions.",
  },
  {
    path: '/our-story',
    label: 'Our Story',
    pageTitle: 'Our Story — VillageVet India',
    description:
      'Learn about the founders, mission, vision, and farmer-first philosophy behind VillageVet India.',
  },
  {
    path: '/services',
    label: 'What We Do',
    pageTitle: 'What We Do — VillageVet India',
    description:
      'Complete livestock and poultry solutions under one roof: veterinary guidance, products, livestock trading, poultry support, and AI farmer assistance.',
  },
  {
    path: '/watch-and-learn',
    label: 'Watch & Learn',
    pageTitle: 'Watch & Learn — VillageVet India Knowledge Hub',
    description:
      'Awareness guides, practical preventive care articles, and educational video resources for cattle, buffalo, poultry, goat, and sheep farming.',
  },
  {
    path: '/contact',
    label: 'Contact Us',
    pageTitle: 'Contact Us — VillageVet India',
    description:
      'Connect with VillageVet India via helpline, email, WhatsApp Channel, Instagram, YouTube, or our direct inquiry form.',
  },
] as const;

const VALID_ROUTE_SET = new Set<string>(NAV_ROUTES.map((route) => route.path));

export function normalizeRoute(pathname: string): AppRoute {
  if (!pathname) {
    return '/';
  }
  const cleanPath = pathname.split(/[?#]/)[0].trim();
  const withoutTrailingSlash =
    cleanPath.length > 1 && cleanPath.endsWith('/')
      ? cleanPath.slice(0, -1)
      : cleanPath;

  const lowered = withoutTrailingSlash.toLowerCase();
  if (VALID_ROUTE_SET.has(lowered)) {
    return lowered as AppRoute;
  }
  return '/';
}

export function getRouteMeta(route: AppRoute): RouteMeta {
  return NAV_ROUTES.find((item) => item.path === route) ?? NAV_ROUTES[0];
}

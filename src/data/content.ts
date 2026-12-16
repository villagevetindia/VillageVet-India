export interface EcosystemHighlight {
  id: string;
  title: string;
  description: string;
  accent: 'gold' | 'terracotta';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  accent: 'gold' | 'terracotta';
  iconKey:
    | 'stethoscope'
    | 'package'
    | 'handshake'
    | 'feather'
    | 'shield'
    | 'mapPin'
    | 'cpu'
    | 'bookOpen';
  featured?: boolean;
}

export interface DifferentiatorItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'heartHandshake' | 'stethoscope' | 'store' | 'smartphone' | 'network';
}

export interface FounderProfile {
  name: string;
  role: string;
  initials: string;
  focus: string;
  note: string;
}

export const BRAND_ASSETS = {
  logoPath: '/assets/aistudio/Village_Vet_Logo_No_Text_87200177.png',
  brandName: 'VillageVet India',
  shortTagline: 'Empowering Farmers. Strengthening Livestock. Building a Better Future.',
} as const;

export const CONTACT_DETAILS = {
  phoneDisplay: '+91 99667 74275',
  phoneHref: 'tel:+919966774275',
  whatsappNumber: '919966774275',
  email: 'villagevetindia@gmail.com',
  emailHref: 'mailto:villagevetindia@gmail.com',
  whatsappUrl: 'https://whatsapp.com/channel/0029VbBoEqWHQbRzx5mMRZ3B',
  instagramUrl: 'https://www.instagram.com/vill.agevet?cnvx=emVqbHg0cmI3Z2Rv',
  youtubeUrl: 'https://youtube.com/@vill.agevet?si=Ku1Uj7PHYxXxiMIZ',
} as const;

export const ECOSYSTEM_HIGHLIGHTS: readonly EcosystemHighlight[] = [
  {
    id: 'vet-care',
    title: 'Accessible Veterinary Care',
    description:
      'Reliable veterinary guidance and preventive health information designed for timely, confident on-farm decisions.',
    accent: 'gold',
  },
  {
    id: 'marketplace',
    title: 'Connected Livestock Marketplace',
    description:
      'Bridging buyers, sellers, and trusted rural suppliers across cattle, buffaloes, goats, sheep, and poultry.',
    accent: 'terracotta',
  },
  {
    id: 'poultry-farm',
    title: 'Poultry & Farm Solutions',
    description:
      'Practical nutrition, flock biosecurity, and daily supply essentials built for Indian poultry and dairy farms.',
    accent: 'gold',
  },
  {
    id: 'ai-assistance',
    title: 'AI Farmer Assistance',
    description:
      'Interactive digital guidance helping farmers find answers to animal health and farm management questions faster.',
    accent: 'terracotta',
  },
] as const;

export const ALL_SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    title: 'Veterinary Support & Guidance',
    description:
      'Making animal healthcare more accessible through veterinary guidance, health-related information and support to help farmers make informed decisions about livestock health and well-being.',
    accent: 'gold',
    iconKey: 'stethoscope',
    featured: true,
  },
  {
    number: '02',
    title: 'Livestock & Poultry Products',
    description:
      'Access essential livestock and poultry farming products, helping farmers find the supplies they need for their daily farm operations.',
    accent: 'terracotta',
    iconKey: 'package',
  },
  {
    number: '03',
    title: 'Livestock Buying & Selling',
    description:
      'A digital platform connecting livestock buyers and sellers. Explore opportunities to buy and sell cows, buffaloes, goats, sheep, poultry birds and eggs.',
    accent: 'gold',
    iconKey: 'handshake',
  },
  {
    number: '04',
    title: 'Poultry Farming Solutions',
    description:
      'Supporting poultry farmers with information, products and solutions related to poultry farming, bird management, nutrition and farm development.',
    accent: 'terracotta',
    iconKey: 'feather',
    featured: true,
  },
  {
    number: '05',
    title: 'Farm Health & Management',
    description:
      'Helping farmers understand animal health, nutrition, preventive care, farm hygiene and management practices through useful information and guidance.',
    accent: 'gold',
    iconKey: 'shield',
  },
  {
    number: '06',
    title: 'Nearby Store Locator',
    description:
      'Find nearby VillageVet stores, explore available products and access store information with convenient location-based services.',
    accent: 'terracotta',
    iconKey: 'mapPin',
  },
  {
    number: '07',
    title: 'AI-Powered Farmer Assistance',
    description:
      'Our digital AI assistant helps farmers access agricultural and veterinary information, ask questions and receive convenient assistance through an interactive platform.',
    accent: 'gold',
    iconKey: 'cpu',
    featured: true,
  },
  {
    number: '08',
    title: 'Farmer Education & Awareness',
    description:
      'Providing informative content, educational resources and practical farming tips to help farmers improve livestock care, understand common animal health concerns and adopt better farming practices.',
    accent: 'terracotta',
    iconKey: 'bookOpen',
  },
] as const;

export const STORY_PARAGRAPHS: readonly string[] = [
  'VillageVet India is an emerging agri-tech and animal healthcare platform dedicated to transforming the livestock and poultry sector in India. We aim to bridge the gap between farmers, veterinary services, livestock products and modern technology by creating a connected ecosystem that makes livestock farming easier, smarter and more accessible.',
  "We understand that livestock farming is more than just a business — it is the livelihood of millions of families. From veterinary care and animal nutrition to farm management and livestock trading, every aspect plays an important role in a farmer's success.",
  'At VillageVet India, we are committed to supporting farmers with accessible veterinary guidance, reliable livestock-related services, quality products and technology-driven solutions. Through our digital platform, we aim to make essential services and information more accessible to farmers, helping them make informed decisions and improve farm productivity.',
  'Our goal is to build a strong connection between farmers, veterinarians, suppliers, retailers and the livestock industry through one integrated platform.',
] as const;

export const DIFFERENTIATORS: readonly DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Farmer-Centric Approach',
    description:
      'Solutions designed around the real needs and challenges of farmers.',
    iconKey: 'heartHandshake',
  },
  {
    number: '02',
    title: 'Accessible Veterinary Support',
    description:
      'Making veterinary information and professional guidance easier to access.',
    iconKey: 'stethoscope',
  },
  {
    number: '03',
    title: 'Connected Marketplace',
    description:
      'Bringing farmers, livestock buyers, sellers and suppliers closer together.',
    iconKey: 'store',
  },
  {
    number: '04',
    title: 'Technology-Driven Solutions',
    description:
      'Using digital technology to simplify livestock management and improve accessibility.',
    iconKey: 'smartphone',
  },
  {
    number: '05',
    title: 'Growing Network',
    description:
      'Building connections between farmers, veterinary professionals and businesses across the livestock industry.',
    iconKey: 'network',
  },
] as const;

export const FOUNDER_PROFILES: readonly FounderProfile[] = [
  {
    name: 'Founding Leadership',
    role: 'Agri-Tech & Rural Operations',
    initials: 'VV',
    focus: 'Farmer-First Ecosystem Architecture',
    note: 'Built directly from conversations with dairy households, poultry growers, and rural veterinary stores across India—uniting dependable supply with practical digital tools.',
  },
  {
    name: 'Veterinary Advisory',
    role: 'Animal Healthcare & Preventive Guidance',
    initials: 'VA',
    focus: 'Accessible Clinical & Farm Knowledge',
    note: 'Focused on preventive vaccination awareness, scientific nutrition, and clearer veterinary support so families can safeguard herd health before emergencies escalate.',
  },
] as const;

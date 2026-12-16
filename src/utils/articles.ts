export type ArticleCategory =
  | 'Cattle & Dairy'
  | 'Poultry Care'
  | 'Goat & Sheep'
  | 'Preventive Health'
  | 'Farm Tech';

export type FilterCategory = 'All' | ArticleCategory;

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface AwarenessArticle {
  id: string;
  title: string;
  category: ArticleCategory;
  readTime: string;
  publishedLabel: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  keyTakeaway: string;
  sections: ArticleSection[];
  checklist: string[];
}

export const FILTER_CATEGORIES: readonly FilterCategory[] = [
  'All',
  'Cattle & Dairy',
  'Poultry Care',
  'Goat & Sheep',
  'Preventive Health',
  'Farm Tech',
] as const;

export const AWARENESS_ARTICLES: readonly AwarenessArticle[] = [
  {
    id: 'monsoon-vaccination-guide',
    title:
      'Essential Monsoon & Seasonal Vaccination Guide for Cattle and Buffaloes',
    category: 'Preventive Health',
    readTime: '5 min read',
    publishedLabel: 'Seasonal Care Guide',
    summary:
      'Protect dairy herds before the rains arrive with a structured schedule for FMD, Haemorrhagic Septicaemia (HS), and Black Quarter (BQ) immunization.',
    imageSrc: '/src/assets/images/article_monsoon_cattle_1797327034966.jpg',
    imageAlt:
      'Healthy Indian Gir dairy cows standing in a clean, dry barn with warm sunlight after monsoon rain',
    keyTakeaway:
      'Vaccinating healthy animals 3 to 4 weeks ahead of the monsoon peak prevents costly outbreaks and protects daily milk yield.',
    sections: [
      {
        heading: 'Why Pre-Monsoon Immunization Matters',
        body: 'High humidity, standing water, and sudden temperature swings during the Indian monsoon trigger rapid outbreaks of bacterial and viral infections. Haemorrhagic Septicaemia (HS) and Black Quarter (BQ) can progress within hours, making preventive vaccination far safer and more economical than emergency treatment.',
      },
      {
        heading: 'Core Seasonal Vaccines to Plan',
        body: 'Schedule Foot and Mouth Disease (FMD) biannually, and administer HS and BQ vaccines before the onset of rains—typically between April and early June depending on regional rainfall. Always confirm the exact timing and dosage with a qualified veterinarian.',
      },
      {
        heading: 'Deworming Before Vaccination',
        body: 'Internal parasites reduce an animal’s immune response. Deworming cattle and buffaloes 10 to 14 days prior to vaccination helps build stronger immunity and improves feed conversion throughout the wet season.',
      },
    ],
    checklist: [
      'Deworm healthy adult animals and calves 10–14 days before scheduled vaccination.',
      'Maintain cold-chain storage for vaccines and never vaccinate animals running a fever.',
      'Keep cattle sheds dry with proper drainage channels and clean straw bedding.',
      'Record vaccination dates and batch details for every cow and buffalo in the herd.',
    ],
  },
  {
    id: 'modern-poultry-biosecurity',
    title:
      'Modern Poultry Biosecurity: Preventing Common Diseases and Boosting Flock Immunity',
    category: 'Poultry Care',
    readTime: '6 min read',
    publishedLabel: 'Flock Management',
    summary:
      'Practical entry protocols, litter hygiene, and clean water practices that protect broiler and layer farms from Ranikhet, IBD, and respiratory stress.',
    imageSrc: '/src/assets/images/article_poultry_biosecurity_1797327033184.jpg',
    imageAlt:
      'Well-ventilated Indian poultry farm interior with healthy brown hens on clean dry litter in morning sunlight',
    keyTakeaway:
      'Consistent gate discipline, dry litter management, and sanitized drinkers stop over 80% of preventable flock disease transmissions.',
    sections: [
      {
        heading: 'Controlling Shed Access & Footbaths',
        body: 'Most poultry infections enter a farm through footwear, feed bags, transport crates, or visiting vehicles. Place a freshly replenished disinfectant footbath at every shed doorway and restrict non-essential entry inside bird housing.',
      },
      {
        heading: 'Litter Quality & Ammonia Control',
        body: 'Damp, caked litter releases ammonia that irritates poultry respiratory tracts and invites coccidiosis. Turn litter regularly, check drinker heights to prevent spillage, and ensure cross-ventilation stays unobstructed.',
      },
      {
        heading: 'All-In, All-Out Rest Periods',
        body: 'Between batches, thoroughly remove old litter, wash surfaces with detergent, disinfect walls and feeders, and allow at least 10 to 14 days of downtime to break disease cycles completely.',
      },
    ],
    checklist: [
      'Refresh disinfectant footbaths every 2 to 3 days or whenever visibly soiled.',
      'Sanitize overhead water tanks and drinker lines weekly to prevent biofilm buildup.',
      'Isolate any lethargic or sneezing birds immediately and consult a poultry vet.',
      'Keep wild birds and rodents out using intact wire mesh along shed curtains.',
    ],
  },
  {
    id: 'balanced-dairy-nutrition',
    title:
      'Balanced Nutrition & Mineral Mixtures: Improving Dairy Yield Naturally',
    category: 'Cattle & Dairy',
    readTime: '5 min read',
    publishedLabel: 'Dairy Nutrition',
    summary:
      'How combining green fodder, dry roughage, concentrate feed, and area-specific mineral mixtures supports sustained milk production and fertility.',
    imageSrc: '/src/assets/images/article_dairy_nutrition_1797327036849.jpg',
    imageAlt:
      'Healthy Indian Murrah buffalo and dairy cow eating fresh green fodder, concentrate feed, and minerals from a clean wooden trough',
    keyTakeaway:
      'Daily chelated mineral supplementation alongside chaffed green and dry fodder steadily boosts both milk fat percentage and conception rates.',
    sections: [
      {
        heading: 'The Right Fodder Balance',
        body: 'Ruminants thrive when green leguminous fodder, non-legume greens, and clean dry straw are chaffed and mixed in balanced proportions. Chaffing reduces wastage by up to 25% and encourages uniform intake.',
      },
      {
        heading: 'Why Mineral Mixtures Are Non-Negotiable',
        body: 'High-yielding cows and buffaloes lose calcium, phosphorus, zinc, and copper daily through milk. A quality mineral mixture (typically 50g to 100g per day depending on yield) prevents milk fever, repeat breeding, and silent heat.',
      },
      {
        heading: 'Clean Water Drives Milk Volume',
        body: 'Milk is roughly 87% water. Providing cool, clean drinking water at least three to four times a day—or free-choice in clean troughs—directly supports peak dry matter intake and lactation.',
      },
    ],
    checklist: [
      'Offer chaffed green and dry fodder in a 2:1 ratio where seasonal greens are available.',
      'Match concentrate feed quantity to actual milk yield plus body maintenance needs.',
      'Mix recommended daily mineral supplement thoroughly into the morning concentrate.',
      'Transition to any new feed ingredient gradually over 7 days to avoid rumen upset.',
    ],
  },
  {
    id: 'scientific-goat-sheep-farming',
    title:
      'Scientific Goat & Sheep Farming: Shelter Hygiene and Deworming Schedules',
    category: 'Goat & Sheep',
    readTime: '5 min read',
    publishedLabel: 'Small Ruminants',
    summary:
      'Elevated slatted housing, routine deworming, and PPR vaccination practices that help smallholder goat and sheep units cut kid mortality.',
    imageSrc: '/src/assets/images/article_goat_farming_1797327036788.jpg',
    imageAlt:
      'Healthy Jamunapari goats eating fresh green leaves inside a clean elevated wooden-slat shelter',
    keyTakeaway:
      'Dry, elevated floors combined with quarterly deworming and timely PPR immunization dramatically improve weight gain and kid survival.',
    sections: [
      {
        heading: 'Designing Dry, Draft-Free Shelters',
        body: 'Goats and sheep are highly sensitive to dampness and cold drafts, which quickly lead to pneumonia and foot rot. Raised wooden or slatted floors allow urine and pellets to drop below, keeping coats clean and dry.',
      },
      {
        heading: 'Strategic Deworming Across Seasons',
        body: 'Internal worms silently drain growth and milk production in small ruminants. Follow a structured deworming schedule—especially before and after the monsoon—and rotate anthelmintic classes under veterinary advice.',
      },
      {
        heading: 'Colostrum & Kid Care',
        body: 'Ensure newborn kids receive colostrum within the first two hours of birth. Keep naval cords disinfected with iodine solution and provide a warm, draft-free kid pen during the first three weeks.',
      },
    ],
    checklist: [
      'Provide at least 10–12 sq. ft. of covered dry floor space per adult goat.',
      'Schedule PPR and Enterotoxaemia (ET) vaccinations with your local veterinarian.',
      'Clean feed mangers daily and elevate troughs to keep fodder off the ground.',
      'Inspect hooves monthly and trim overgrown horn to prevent lameness.',
    ],
  },
  {
    id: 'heat-stress-management',
    title:
      'Early Signs of Heat Stress in Livestock & Poultry: Practical Farm Management Tips',
    category: 'Preventive Health',
    readTime: '4 min read',
    publishedLabel: 'Summer Readiness',
    summary:
      'Spot rapid panting, reduced feed intake, and milk drops early—and apply simple shade, airflow, and electrolyte strategies during Indian summers.',
    imageSrc: '/src/assets/images/article_heat_stress_1797327037565.jpg',
    imageAlt:
      'Indian dairy cattle resting calmly under a ventilated shaded shelter beside a clean stone drinking water trough',
    keyTakeaway:
      'Shifting heavy feeding to cooler morning and evening hours while cooling roofs and water troughs protects herds during peak summer heatwaves.',
    sections: [
      {
        heading: 'Recognizing Early Warning Signs',
        body: 'Before serious illness strikes, heat-stressed cattle show faster breathing rates, open-mouth panting, drooling, and crowding around water troughs. In poultry, birds spread their wings away from the body and pant visibly.',
      },
      {
        heading: 'Low-Cost Shed Cooling Measures',
        body: 'Paint metal shed roofs white to reflect solar radiation, thatch or cover roofs with paddy straw, and hang wet gunny curtains along sun-facing sides. Combine gentle air movement with intermittent misting where humidity permits.',
      },
      {
        heading: 'Smart Summer Feeding & Hydration',
        body: 'Serve 60% of daily roughage during cooler evening and early morning hours so digestive heat peaks after sunset. Add veterinarian-recommended electrolytes and vitamin C to drinking water during extreme heat spells.',
      },
    ],
    checklist: [
      'Keep water troughs shaded and refill with cool fresh water multiple times daily.',
      'Avoid moving, deworming, or vaccinating animals during midday peak heat.',
      'Monitor respiration rate—more than 60 breaths per minute in cattle signals heat stress.',
      'Reduce bird stocking density slightly in poultry sheds during peak summer batches.',
    ],
  },
  {
    id: 'digital-records-ai-farmer-assistance',
    title:
      'How Digital Records and AI Assistance Help Smallholder Farmers Reduce Vet Costs',
    category: 'Farm Tech',
    readTime: '5 min read',
    publishedLabel: 'Smart Agri-Tech',
    summary:
      'Keeping simple vaccination logs, breeding dates, and using guided digital veterinary assistance helps farmers catch health issues earlier and avoid avoidable losses.',
    imageSrc: '/src/assets/images/article_digital_farm_tech_1797327035809.jpg',
    imageAlt:
      'Indian livestock farmer and veterinarian outdoors reviewing animal health records together on a smartphone next to healthy cattle',
    keyTakeaway:
      'Simple digital health timelines turn reactive emergency visits into predictable preventive care—saving both treatment costs and lost production.',
    sections: [
      {
        heading: 'Ending Guesswork with Animal Health Logs',
        body: 'When a cow stops eating or milk drops suddenly, having her recent calving date, deworming history, and past treatments in one place helps a veterinarian reach an accurate diagnosis far faster.',
      },
      {
        heading: 'Timely Reminders That Protect Income',
        body: 'A missed heat cycle or forgotten booster vaccine can quietly cost a dairy household weeks of lost milk or an entire season’s calf crop. Digital tracking keeps breeding windows and immunization dates right at hand.',
      },
      {
        heading: 'Guided AI Assistance for Everyday Questions',
        body: 'With accessible digital guidance, farmers can quickly check early symptoms, ration fundamentals, or seasonal biosecurity checklists in clear language—knowing when home management is enough and when urgent veterinary care is needed.',
      },
    ],
    checklist: [
      'Assign every cow, buffalo, or breeding buck a simple tag number or name in your log.',
      'Track three core dates first: last vaccination, last deworming, and last heat/AI date.',
      'Note daily milk yield changes so subtle mastitis or fever is spotted on Day 1.',
      'Share digital notes directly with your veterinarian before every consultation.',
    ],
  },
] as const;

export function filterArticlesByCategory(
  articles: readonly AwarenessArticle[],
  category: FilterCategory
): AwarenessArticle[] {
  if (category === 'All') {
    return [...articles];
  }
  return articles.filter((article) => article.category === category);
}

export function getFeaturedArticles(
  articles: readonly AwarenessArticle[],
  count = 2
): AwarenessArticle[] {
  if (count <= 0) {
    return [];
  }
  return articles.slice(0, count);
}

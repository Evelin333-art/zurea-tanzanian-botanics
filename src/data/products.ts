export type ProductCategory = 'Face' | 'Body' | 'Hands & lips' | 'Bath';

export type VesselType =
  | 'dropper'
  | 'jar'
  | 'wide-jar'
  | 'bottle'
  | 'balm-jar'
  | 'tall-gel'
  | 'tube'
  | 'mist'
  | 'tin'
  | 'bath-jar'
  | 'pump';

export type VesselTone = 'amber' | 'frosted' | 'olive' | 'clay' | 'espresso';

export interface Product {
  id: number;
  featuredOrder: number;
  name: string;
  size: string;
  category: ProductCategory;
  ingredient: string;
  ritualNote: string;
  vesselType: VesselType;
  vesselTone: VesselTone;
  photo?: string;
}

export const EDITORIAL_IMAGES = {
  hero: `${import.meta.env.BASE_URL}assets/aistudio/01-baobab-facial-oil_270faf36.jpg`,
  botanics: new URL('../assets/images/zurea_tanzanian_botanics_1796144901897.jpg', import.meta.url).href,
  spa: new URL('../assets/images/zurea_aureva_spa_1796144903205.jpg', import.meta.url).href,
} as const;

export const CATEGORIES: readonly ('All' | ProductCategory)[] = [
  'All',
  'Face',
  'Body',
  'Hands & lips',
  'Bath',
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 1,
    featuredOrder: 1,
    name: 'Baobab Facial Oil',
    size: '30 ml',
    category: 'Face',
    ingredient: 'Baobab',
    ritualNote: 'Amber glass pipette vessel inspired by cold-pressed Tanzanian baobab seed.',
    vesselType: 'dropper',
    vesselTone: 'amber',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/01-baobab-facial-oil_270faf36.jpg`,
  },
  {
    id: 2,
    featuredOrder: 2,
    name: 'Moringa Body Cream',
    size: '200 ml',
    category: 'Body',
    ingredient: 'Moringa',
    ritualNote: 'Amber glass apothecary jar inspired by lush East African moringa groves.',
    vesselType: 'jar',
    vesselTone: 'amber',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/02-moringa-body-cream_1468886a.jpg`,
  },
  {
    id: 3,
    featuredOrder: 3,
    name: 'Coconut Body Scrub',
    size: '200 g',
    category: 'Body',
    ingredient: 'Coconut',
    ritualNote: 'Wide-mouth glass vessel imagined for slow coastal exfoliation rituals.',
    vesselType: 'wide-jar',
    vesselTone: 'frosted',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/03-coconut-body-scrub_da297bd3.jpg`,
  },
  {
    id: 4,
    featuredOrder: 4,
    name: 'Zanzibar Clove Body Oil',
    size: '100 ml',
    category: 'Body',
    ingredient: 'Clove',
    ritualNote: 'Amber glass pump bottle inspired by the warm aromatic spice orchards of Zanzibar.',
    vesselType: 'bottle',
    vesselTone: 'amber',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/04-zanzibar-clove-body-oil_c5f0022c.jpg`,
  },
  {
    id: 5,
    featuredOrder: 5,
    name: 'Botanical Cleansing Balm',
    size: '50 g',
    category: 'Face',
    ingredient: 'Botanicals',
    ritualNote: 'Compact frosted balm pot conceived for unhurried evening cleansing.',
    vesselType: 'balm-jar',
    vesselTone: 'amber',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/05-botanical-cleansing-balm_e310f035.jpg`,
  },
  {
    id: 6,
    featuredOrder: 6,
    name: 'Moringa Facial Serum',
    size: '30 ml',
    category: 'Face',
    ingredient: 'Moringa',
    ritualNote: 'UV-protective amber dropper bottle inspired by fresh East African moringa.',
    vesselType: 'dropper',
    vesselTone: 'olive',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/06-moringa-facial-serum_6f934350.jpg`,
  },
  {
    id: 7,
    featuredOrder: 7,
    name: 'Baobab Night Cream',
    size: '50 ml',
    category: 'Face',
    ingredient: 'Baobab',
    ritualNote: 'Weighted amber glass jar with brushed gold lid designed for quiet evening skincare.',
    vesselType: 'jar',
    vesselTone: 'clay',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/07-baobab-night-cream_14bfa887.jpg`,
  },
  {
    id: 8,
    featuredOrder: 8,
    name: 'Aloe Vera Facial Gel',
    size: '100 ml',
    category: 'Face',
    ingredient: 'Aloe vera',
    ritualNote: 'Amber glass pump dispenser inspired by sun-drenched coastal aloe leaves.',
    vesselType: 'tall-gel',
    vesselTone: 'olive',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/08-aloe-vera-facial-gel_bcde763a.jpg`,
  },
  {
    id: 9,
    featuredOrder: 9,
    name: 'Coconut & Vanilla Body Butter',
    size: '200 ml',
    category: 'Body',
    ingredient: 'Coconut, vanilla',
    ritualNote: 'Generous amber glass jar uniting island coconut and cured vanilla bean notes.',
    vesselType: 'wide-jar',
    vesselTone: 'clay',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/09-coconut-and-vanilla-body-butter_576cfcb4.jpg`,
  },
  {
    id: 10,
    featuredOrder: 10,
    name: 'Zanzibar Coffee Body Scrub',
    size: '200 g',
    category: 'Body',
    ingredient: 'Coffee',
    ritualNote: 'Rich amber apothecary jar inspired by roasted East African coffee.',
    vesselType: 'wide-jar',
    vesselTone: 'espresso',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/10-zanzibar-coffee-body-scrub_129dc402.jpg`,
  },
  {
    id: 11,
    featuredOrder: 11,
    name: 'Hibiscus Facial Mask',
    size: '75 ml',
    category: 'Face',
    ingredient: 'Hibiscus',
    ritualNote: 'Amber glass jar with gold cap referencing Tanzanian roselle hibiscus.',
    vesselType: 'balm-jar',
    vesselTone: 'clay',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/11-hibiscus-facial-mask_3bef2a58.jpg`,
  },
  {
    id: 12,
    featuredOrder: 12,
    name: 'Baobab & Shea Hand Cream',
    size: '75 ml',
    category: 'Hands & lips',
    ingredient: 'Baobab, shea',
    ritualNote: 'Matte ivory hand cream tube with gold cap conceived for daily travel and bedside rituals.',
    vesselType: 'tube',
    vesselTone: 'frosted',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/12-baobab-and-shea-hand-cream_cc88f09e.jpg`,
  },
  {
    id: 13,
    featuredOrder: 13,
    name: 'Hydrating Facial Mist',
    size: '100 ml',
    category: 'Face',
    ingredient: 'Baobab, moringa',
    ritualNote: 'Fine-mist amber glass atomizer inspired by morning dew over the Zanzibar coastline.',
    vesselType: 'mist',
    vesselTone: 'olive',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/13-hydrating-facial-mist_a52fdc0d.jpg`,
  },
  {
    id: 14,
    featuredOrder: 14,
    name: 'Coconut Lip Balm',
    size: '15 g',
    category: 'Hands & lips',
    ingredient: 'Coconut',
    ritualNote: 'Frosted pocket glass pot with gold lid for understated daily lip care.',
    vesselType: 'tin',
    vesselTone: 'frosted',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/14-coconut-lip-balm_b4cd4368.jpg`,
  },
  {
    id: 15,
    featuredOrder: 15,
    name: 'Zanzibar Spice Bath Salts',
    size: '300 g',
    category: 'Bath',
    ingredient: 'Spices',
    ritualNote: 'Clear glass apothecary jar inspired by mineral sea salt and island spices.',
    vesselType: 'bath-jar',
    vesselTone: 'espresso',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/15-zanzibar-spice-bath-salts_b85a23ec.jpg`,
  },
  {
    id: 16,
    featuredOrder: 16,
    name: 'Moringa & Coconut Body Wash',
    size: '250 ml',
    category: 'Bath',
    ingredient: 'Moringa, coconut',
    ritualNote: 'Refillable gold-pump bottle designed for Aureva Zanzibar bath suites.',
    vesselType: 'pump',
    vesselTone: 'amber',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/16-moringa-and-coconut-body-wash_d214649c.jpg`,
  },
];

export interface BotanicalInspiration {
  name: string;
  latinName: string;
  filterKey: string;
  note: string;
}

export const BOTANICAL_INSPIRATIONS: BotanicalInspiration[] = [
  {
    name: 'Baobab',
    latinName: 'Adansonia digitata',
    filterKey: 'Baobab',
    note: 'Revered across Tanzania as the tree of life, inspiring our concept facial oils, night creams, and hand care.',
  },
  {
    name: 'Moringa',
    latinName: 'Moringa oleifera',
    filterKey: 'Moringa',
    note: 'Delicate sun-loving leaves that shape the direction for our lightweight serums, creams, and bath washes.',
  },
  {
    name: 'Coconut',
    latinName: 'Cocos nucifera',
    filterKey: 'Coconut',
    note: 'Coastal groves along the Indian Ocean inspire tactile body scrubs, rich butters, and simple daily lip care.',
  },
  {
    name: 'Aloe Vera',
    latinName: 'Aloe barbadensis',
    filterKey: 'Aloe vera',
    note: 'Selected as a cooling botanical reference for calm, water-light facial gel concepts after sun-filled days.',
  },
  {
    name: 'Hibiscus',
    latinName: 'Hibiscus sabdariffa',
    filterKey: 'Hibiscus',
    note: 'Sun-dried crimson calyces informing the sensory palette of our restorative concept facial mask.',
  },
  {
    name: 'Zanzibar Clove',
    latinName: 'Syzygium aromaticum',
    filterKey: 'Clove',
    note: 'The storied spice heritage of Zanzibar inspires warming evening body oils and aromatic soaking rituals.',
  },
];

export interface PolicyItem {
  id: string;
  title: string;
  body: string;
}

export const POLICIES: PolicyItem[] = [
  {
    id: 'delivery',
    title: 'Delivery and returns',
    body: 'Concept only. Delivery areas, fees, times and returns terms are not finalised. No orders are accepted.',
  },
  {
    id: 'privacy',
    title: 'Privacy and cookies',
    body: 'This static demo does not collect personal information or use analytics or payment services. A live store would require a reviewed privacy and cookie policy.',
  },
  {
    id: 'terms',
    title: 'Terms and product safety',
    body: 'Educational prototype. Product images are generated concepts. Prices, cosmetic claims, ingredients, instructions and safety warnings require verification before commercial use.',
  },
  {
    id: 'faq',
    title: 'FAQ',
    body: 'Products are not currently available for purchase. Sizes shown are proposed. Allergy and skin suitability information will be confirmed after formulation.',
  },
];

function capitalizeFirst(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function getIngredientTokens(ingredient: string): string[] {
  return ingredient.split(',').map((item) => capitalizeFirst(item));
}

export function getUniqueIngredients(): string[] {
  const tokens = PRODUCTS.flatMap((product) => getIngredientTokens(product.ingredient));
  return Array.from(new Set(tokens)).sort((a, b) => a.localeCompare(b));
}

export function getUniqueSizes(): string[] {
  const sizes = PRODUCTS.map((product) => product.size);
  return Array.from(new Set(sizes)).sort((a, b) => a.localeCompare(b));
}

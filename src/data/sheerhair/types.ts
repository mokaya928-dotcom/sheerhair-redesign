export type CurrencyCode = "GBP" | "USD" | "EUR" | "CHF";

export interface SheerOption {
  name: string;
  values: string[];
}

export interface SheerVariant {
  id: number;
  title: string;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  pricePence: number;
  compareAtPricePence: number | null;
  available: boolean;
  sku: string;
}

export interface SheerProduct {
  id: number;
  handle: string;
  title: string;
  category: string;
  collections: string[];
  description: string;
  pricePence: number;
  minPricePence: number;
  maxPricePence: number;
  priceVaries: boolean;
  compareAtPricePence: number | null;
  available: boolean;
  featuredImage: string;
  images: string[];
  options: SheerOption[];
  variants: SheerVariant[];
  tags: string[];
}

export interface SheerCollection {
  id: number;
  handle: string;
  title: string;
  description: string;
  productHandles: string[];
  liveCount: number;
  shopifyTotalCount: number;
}

export interface SheerNavChild {
  label: string;
  href: string;
}

export interface SheerNavItem {
  label: string;
  href: string;
  children: SheerNavChild[];
}

export interface SheerHeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  pcImage: string;
  mobileImage: string;
  hasEmbeddedText: boolean;
}

export interface SheerInstaPost {
  id: string;
  src: string;
  caption: string;
  href: string;
  isVideo: boolean;
}

export interface SheerLookbookItem {
  id: string;
  src: string;
  alt: string;
  collectionHref: string;
  label: string;
}

export interface SheerPageData {
  slug: string;
  route: string;
  title: string;
  subtitle: string;
  body: string;
}

export interface Author {
  _id: string;
  name: string;
  slug: string;
  image?: SanityImage;
  bio?: string;
  role?: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: string;
  color?: string;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
}

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  body?: PortableTextBlock[];
  featuredImage?: SanityImage;
  author?: Author;
  categories?: Category[];
  tags?: string[];
  publishedAt: string;
  readingTime?: number;
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
}

export interface PortableTextBlock {
  _type: string;
  _key: string;
  children?: PortableTextSpan[];
  style?: string;
  markDefs?: MarkDef[];
  level?: number;
  listItem?: string;
  asset?: { _ref: string; _type: string };
  alt?: string;
  caption?: string;
  language?: string;
  code?: string;
  url?: string;
}

export interface PortableTextSpan {
  _type: string;
  _key: string;
  text: string;
  marks?: string[];
}

export interface MarkDef {
  _type: string;
  _key: string;
  href?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  label: string;
  price: string;
  period: string;
  description: string;
  highlight?: boolean;
  highlightColor?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  accent: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
}

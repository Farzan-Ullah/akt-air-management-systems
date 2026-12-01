export type NavItem = {
  label: string;
  url: string;
  children?: { label: string; url: string }[];
};

export type SiteSettings = {
  companyName: string;
  shortName: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  whatsapp: string;
  website: string;
  address: string;
  mapsUrl: string;
  businessHours: string;
  heroImageUrl: string;
  aboutImageUrl: string;
  footerTagline: string;
  footerDescription: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    defaultKeywords: string;
    ogImageUrl: string;
  };
};

export type ServiceGroup = "ducting" | "steel" | "hvac";

export type ServiceItem = {
  slug: string;
  group: ServiceGroup;
  groupLabel: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  specifications?: string;
  imageUrl: string;
  features: string[];
  benefits: string[];
};

export type ProjectItem = {
  slug: string;
  title: string;
  category: string;
  clientName: string;
  location: string;
  completionDate: string;
  description: string;
  fullDescription: string;
  imageUrl: string;
};

export type IndustryItem = {
  slug: string;
  title: string;
  description: string;
  servicesOffered: string[];
  imageUrl: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type AboutData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  whoWeAre: string;
  mission: string;
  vision: string;
  manufacturingEdgeTitle: string;
  manufacturingEdge: string;
  heroImageUrl: string;
  introImageUrl: string;
  workshopImageUrl: string;
};

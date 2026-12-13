import type { IconName } from "@/lib/icons";

export type ServiceIconName =
  "Zap" | "Wrench" | "Cctv" | "Snowflake" | "Waves" | "Network" | "SolarPanel" | "HouseWifi";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIconName;
  short: string;
  description: string;
  features: string[];
  image: string;
  /** Une phrase par secteur : maisons, maisons intelligentes, industrie. */
  sectors: Sectors;
};

export type SectorKey = "home" | "smart" | "industrial";
export type Sectors = Record<SectorKey, string>;

type IconText = { icon: IconName; title: string; text: string };

/** Structure commune des textes du site, une instance par langue. */
export type Dictionary = {
  meta: {
    /** Attribut lang de <html>. */
    htmlLang: string;
    dir: "rtl" | "ltr";
    /** Locale Open Graph, ex. "fr_MA". */
    ogLocale: string;
  };
  company: {
    manager: string;
    managerTitle: string;
    country: string;
    /** TODO: ville réelle de l'entreprise. */
    city: string;
    /** Ville + pays, avec la ponctuation de la langue. */
    location: string;
    hours: string;
    tagline: string;
    shortDescription: string;
  };
  whatsapp: {
    default: string;
    service: (serviceTitle: string) => string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    serviceTitleSuffix: string;
    serviceDescriptionSuffix: string;
  };
  /** hash = ancre de la page d'accueil (ex. "#services"). */
  navLinks: { label: string; hash: string }[];
  ui: {
    call: string;
    callUs: string;
    quote: string;
    whatsapp: string;
    gmail: string;
    learnMore: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    mainNav: string;
    mobileNav: string;
    skipToContent: string;
    whatsappFloat: string;
    backHome: string;
    allServices: string;
    otherServices: string;
    included: string;
    home: string;
    services: string;
    filterLabel: string;
    statsLabel: string;
    language: string;
    quoteOpen: string;
    quoteClose: string;
    rating: (n: number) => string;
    notFoundTitle: string;
    notFoundText: string;
    sectorsTitle: string;
    sectors: Sectors;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badges: { icon: IconName; label: string }[];
    /** Message d'accueil affiché dans la carte du hero. */
    welcome: { title: string; question: string; text: string; values: string[] };
  };
  servicesSection: { eyebrow: string; title: string; subtitle: string };
  services: Service[];
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    points: IconText[];
    /** Types de clients servis (entreprises, villas…). */
    clientsTitle: string;
    clients: { icon: IconName; label: string }[];
  };
  processSection: { eyebrow: string; title: string; steps: IconText[] };
  projectsSection: { eyebrow: string; title: string; subtitle: string; all: string };
  projects: { title: string; service: string; image: string }[];
  stats: { value: number; suffix: string; label: string }[];
  testimonialsSection: { eyebrow: string; title: string };
  testimonials: { name: string; role: string; text: string; rating: number }[];
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailShort: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      success: string;
      errors: { name: string; phone: string; email: string; service: string; message: string };
    };
    cards: {
      phone: string;
      email: string;
      whatsapp: string;
      whatsappText: string;
      whatsappScan: string;
      location: string;
      hours: string;
    };
    mapTitle: string;
    openInMaps: string;
  };
  footer: {
    description: string;
    servicesTitle: string;
    contactTitle: string;
    linksTitle: string;
    rights: string;
  };
};

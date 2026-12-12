/**
 * DK Technologies — contenu et configuration du site.
 *
 * Tout le texte du site est centralisé ici pour faciliter les modifications
 * et une future traduction (arabe / anglais).
 */

/* -------------------------------------------------------------------------- */
/*  Constantes à modifier facilement                                          */
/* -------------------------------------------------------------------------- */

/** Numéro WhatsApp au format international, sans "+" ni espaces. */
export const WHATSAPP_NUMBER = "212662328269";

/** TODO: remplacer par la ville réelle de l'entreprise. */
export const CITY = "VILLE";

/** TODO: remplacer par le nom de domaine définitif (utilisé pour le SEO, sitemap, Open Graph). */
export const SITE_URL = "https://www.dktechnologies.ma";

/**
 * TODO: remplacer par le lien "Intégrer une carte" de Google Maps
 * (Google Maps → Partager → Intégrer une carte → copier l'URL du src).
 */
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${CITY}, Maroc`,
)}&z=13&output=embed`;

/* -------------------------------------------------------------------------- */
/*  Entreprise                                                                */
/* -------------------------------------------------------------------------- */

export const company = {
  name: "DK Technologies",
  legalName: "DK TECHNOLOGIES",
  manager: "Mohammed Doukkali",
  managerTitle: "Gérant",
  country: "Maroc",
  countryCode: "MA",
  city: CITY,
  email: "dktechnologiesw@gmail.com",
  phones: [
    { display: "06 62 32 82 69", tel: "+212662328269" },
    { display: "06 23 63 73 07", tel: "+212623637307" },
  ],
  whatsapp: WHATSAPP_NUMBER,
  hours: "Lun – Sam : 8h30 – 19h00",
  tagline: "Vos solutions techniques, de A à Z",
  shortDescription:
    "Électricité, plomberie, vidéosurveillance, climatisation, piscine, réseau et énergie solaire : une seule entreprise pour tous vos travaux techniques au Maroc.",
} as const;

export const telHref = (tel: string) => `tel:${tel}`;
export const mailHref = `mailto:${company.email}`;

/** Construit un lien wa.me avec un message pré-rempli. */
export function whatsappHref(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage = "Bonjour DK Technologies, je souhaite obtenir un devis.";

/* -------------------------------------------------------------------------- */
/*  SEO                                                                       */
/* -------------------------------------------------------------------------- */

export const seo = {
  title: "DK Technologies | Électricité, Plomberie, Climatisation, Solaire au Maroc",
  titleTemplate: "%s | DK Technologies",
  description:
    "DK Technologies : électricité, plomberie, installation de caméras de surveillance, climatisation, piscine, réseau informatique et énergie solaire au Maroc. Devis gratuit, intervention rapide.",
  keywords: [
    "électricien Maroc",
    "plombier Maroc",
    "installation caméras surveillance",
    "climatisation Maroc",
    "piscine",
    "câblage réseau",
    "panneaux solaires Maroc",
    "DK Technologies",
  ],
  ogImage: "/images/og.jpg",
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Services", href: "/#services" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Réalisations", href: "/#realisations" },
  { label: "Contact", href: "/#contact" },
] as const;

export const ui = {
  call: "Appeler",
  callUs: "Appelez-nous",
  quote: "Demander un devis",
  whatsapp: "WhatsApp",
  learnMore: "En savoir plus",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  skipToContent: "Aller au contenu",
  whatsappFloat: "Discuter sur WhatsApp",
  backHome: "Retour à l'accueil",
  otherServices: "Nos autres services",
  included: "Ce que nous proposons",
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Entreprise multi-services au Maroc",
  title: "Vos solutions techniques, de A\u00a0à\u00a0Z",
  subtitle:
    "Électricité, plomberie, caméras de surveillance, climatisation, piscine, réseau informatique et énergie solaire : un seul interlocuteur pour vos projets résidentiels et professionnels.",
  badges: [
    { icon: "Clock", label: "Intervention rapide" },
    { icon: "BadgeCheck", label: "Devis gratuit" },
    { icon: "ShieldCheck", label: "Travail garanti" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export type ServiceIconName =
  "Zap" | "Wrench" | "Cctv" | "Snowflake" | "Waves" | "Network" | "SolarPanel";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIconName;
  short: string;
  description: string;
  features: string[];
  image: string;
};

export const servicesSection = {
  eyebrow: "Nos services",
  title: "7 spécialités, une seule équipe",
  subtitle:
    "Des techniciens qualifiés pour l'installation, l'entretien et le dépannage de vos équipements.",
};

export const services: Service[] = [
  {
    slug: "electricite",
    title: "Électricité",
    icon: "Zap",
    short:
      "Installation, mise aux normes et dépannage électrique pour maisons, appartements et locaux professionnels.",
    description:
      "Nos électriciens réalisent vos installations neuves comme vos rénovations, dans le respect des normes en vigueur. Du simple dépannage à l'équipement complet d'un bâtiment, nous assurons un travail propre, sécurisé et durable.",
    features: [
      "Installation électrique complète (neuf et rénovation)",
      "Mise aux normes et remplacement de tableaux électriques",
      "Éclairage intérieur et extérieur, LED",
      "Prises, interrupteurs et circuits spécialisés",
      "Recherche de pannes et dépannage rapide",
      "Installation de groupes électrogènes et onduleurs",
    ],
    image: "/images/services/electricite.jpg",
  },
  {
    slug: "plomberie",
    title: "Plomberie",
    icon: "Wrench",
    short:
      "Installation sanitaire, réparation de fuites et chauffe-eau, avec une intervention rapide.",
    description:
      "De la salle de bain à la cuisine, nous prenons en charge l'ensemble de vos travaux de plomberie : installation, remplacement et réparation, avec du matériel de qualité pour éviter les mauvaises surprises.",
    features: [
      "Installation et rénovation sanitaire",
      "Détection et réparation de fuites",
      "Installation et entretien de chauffe-eau",
      "Débouchage de canalisations",
      "Raccordement d'électroménager",
      "Pose de surpresseurs et pompes",
    ],
    image: "/images/services/plomberie.jpg",
  },
  {
    slug: "cameras-surveillance",
    title: "Installation Caméras",
    icon: "Cctv",
    short:
      "Systèmes de vidéosurveillance HD avec accès à distance sur smartphone, pour vos biens et vos locaux.",
    description:
      "Protégez votre maison, votre commerce ou votre entreprise avec un système de vidéosurveillance adapté. Nous étudions votre site, installons les caméras et configurons la consultation à distance sur votre téléphone.",
    features: [
      "Étude et conseil sur l'emplacement des caméras",
      "Caméras IP et analogiques HD, vision nocturne",
      "Enregistreurs NVR / DVR et stockage",
      "Visualisation à distance sur smartphone",
      "Interphones et visiophones",
      "Maintenance et extension de systèmes existants",
    ],
    image: "/images/services/cameras-surveillance.jpg",
  },
  {
    slug: "climatisation",
    title: "Climatisation",
    icon: "Snowflake",
    short:
      "Installation, entretien et réparation de climatiseurs pour un confort optimal toute l'année.",
    description:
      "Nous vous conseillons sur le choix de l'équipement le plus adapté à votre espace et à votre budget, puis nous assurons une installation soignée et un entretien régulier pour prolonger la durée de vie de vos appareils.",
    features: [
      "Installation de climatiseurs split, multi-split et gainables",
      "Entretien et nettoyage périodique",
      "Réparation et diagnostic de pannes",
      "Recharge de gaz réfrigérant",
      "Contrats de maintenance pour professionnels",
    ],
    image: "/images/services/climatisation.jpg",
  },
  {
    slug: "piscine",
    title: "Piscine",
    icon: "Waves",
    short:
      "Équipement, filtration et entretien de piscines pour une eau saine et des installations fiables.",
    description:
      "Nous installons et entretenons les équipements techniques de votre piscine : pompes, filtration, éclairage et traitement de l'eau, pour profiter d'une eau claire en toute tranquillité.",
    features: [
      "Installation de pompes et systèmes de filtration",
      "Éclairage subaquatique LED",
      "Traitement de l'eau et électrolyseurs",
      "Local technique et raccordements",
      "Entretien régulier et remise en service",
      "Dépannage des équipements",
    ],
    image: "/images/services/piscine.jpg",
  },
  {
    slug: "reseau-informatique",
    title: "Réseau",
    icon: "Network",
    short: "Câblage informatique, Wi-Fi et baies de brassage pour des réseaux rapides et stables.",
    description:
      "Nous concevons et installons l'infrastructure réseau de vos bureaux, commerces et habitations : câblage structuré, Wi-Fi performant et équipements actifs, pour une connexion fiable partout.",
    features: [
      "Câblage structuré (RJ45, fibre optique)",
      "Installation et organisation de baies de brassage",
      "Wi-Fi professionnel et couverture complète",
      "Configuration de routeurs et switchs",
      "Tests, certification et étiquetage",
    ],
    image: "/images/services/reseau-informatique.jpg",
  },
  {
    slug: "energie-solaire",
    title: "Énergie Solaire",
    icon: "SolarPanel",
    short:
      "Panneaux photovoltaïques, pompage et chauffe-eau solaires pour réduire durablement vos factures.",
    description:
      "Profitez de l'ensoleillement exceptionnel du Maroc. Nous dimensionnons et installons votre système solaire, raccordé au réseau ou autonome, pour réduire vos factures d'électricité et gagner en autonomie.",
    features: [
      "Étude et dimensionnement de votre installation",
      "Panneaux photovoltaïques (réseau, hybride, autonome)",
      "Pompage solaire pour l'agriculture",
      "Chauffe-eau solaires",
      "Batteries et onduleurs",
      "Maintenance et nettoyage des panneaux",
    ],
    image: "/images/services/energie-solaire.jpg",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/* -------------------------------------------------------------------------- */
/*  À propos / Pourquoi nous choisir                                          */
/* -------------------------------------------------------------------------- */

export const about = {
  eyebrow: "À propos",
  title: "Pourquoi nous choisir ?",
  intro:
    "DK Technologies accompagne particuliers et professionnels dans tous leurs travaux techniques. Sous la direction de Mohammed Doukkali, notre équipe réunit plusieurs corps de métier pour vous offrir un service complet, de l'étude jusqu'au service après-vente.",
  points: [
    {
      icon: "Users",
      title: "Expertise multi-métiers",
      text: "Un seul interlocuteur pour l'électricité, la plomberie, la climatisation, le solaire et plus encore.",
    },
    {
      icon: "BadgeCheck",
      title: "Matériel de qualité",
      text: "Nous travaillons avec des équipements fiables et des marques reconnues, pour des installations durables.",
    },
    {
      icon: "Tag",
      title: "Prix transparents",
      text: "Un devis clair et détaillé, gratuit et sans engagement, sans frais cachés.",
    },
    {
      icon: "Headset",
      title: "Service après-vente",
      text: "Nous restons disponibles après l'installation pour l'entretien, les réglages et les dépannages.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  Processus                                                                 */
/* -------------------------------------------------------------------------- */

export const processSection = {
  eyebrow: "Notre méthode",
  title: "Un processus simple et clair",
  steps: [
    {
      icon: "Phone",
      title: "Contact",
      text: "Appelez-nous ou écrivez-nous sur WhatsApp pour nous décrire votre besoin.",
    },
    {
      icon: "ClipboardList",
      title: "Diagnostic / Devis",
      text: "Nous étudions votre projet sur place et vous remettons un devis gratuit et détaillé.",
    },
    {
      icon: "HardHat",
      title: "Installation",
      text: "Nos techniciens réalisent les travaux dans les délais, avec soin et en toute sécurité.",
    },
    {
      icon: "ShieldCheck",
      title: "Suivi",
      text: "Nous vérifions le bon fonctionnement et assurons l'entretien et le service après-vente.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  Réalisations                                                              */
/* -------------------------------------------------------------------------- */

export const projectsSection = {
  eyebrow: "Réalisations",
  title: "Quelques-uns de nos chantiers",
  subtitle: "Découvrez un aperçu des installations réalisées par nos équipes.",
  all: "Tous",
};

/** TODO: remplacer les images dans /public/images/realisations/ par de vraies photos de chantiers. */
export const projects: { title: string; service: string; image: string }[] = [
  {
    title: "Tableau électrique résidentiel",
    service: "electricite",
    image: "/images/realisations/projet-1.jpg",
  },
  {
    title: "Installation de panneaux solaires",
    service: "energie-solaire",
    image: "/images/realisations/projet-2.jpg",
  },
  {
    title: "Vidéosurveillance d'un commerce",
    service: "cameras-surveillance",
    image: "/images/realisations/projet-3.jpg",
  },
  {
    title: "Climatisation de bureaux",
    service: "climatisation",
    image: "/images/realisations/projet-4.jpg",
  },
  {
    title: "Local technique de piscine",
    service: "piscine",
    image: "/images/realisations/projet-5.jpg",
  },
  {
    title: "Baie de brassage informatique",
    service: "reseau-informatique",
    image: "/images/realisations/projet-6.jpg",
  },
  {
    title: "Rénovation de salle de bain",
    service: "plomberie",
    image: "/images/realisations/projet-7.jpg",
  },
  {
    title: "Pompage solaire agricole",
    service: "energie-solaire",
    image: "/images/realisations/projet-8.jpg",
  },
  {
    title: "Éclairage extérieur LED",
    service: "electricite",
    image: "/images/realisations/projet-9.jpg",
  },
];

/* -------------------------------------------------------------------------- */
/*  Chiffres clés                                                             */
/* -------------------------------------------------------------------------- */

/** TODO: remplacer par les vrais chiffres de l'entreprise. */
export const stats = [
  { value: 350, suffix: "+", label: "Projets réalisés" },
  { value: 300, suffix: "+", label: "Clients satisfaits" },
  { value: 10, suffix: "+", label: "Années d'expérience" },
  { value: 7, suffix: "", label: "Spécialités" },
];

/* -------------------------------------------------------------------------- */
/*  Témoignages                                                               */
/* -------------------------------------------------------------------------- */

export const testimonialsSection = {
  eyebrow: "Témoignages",
  title: "Ils nous ont fait confiance",
};

/**
 * TODO: témoignages FICTIFS servant d'exemple.
 * À remplacer par de vrais avis clients (avec leur accord) avant la mise en ligne.
 */
export const testimonials = [
  {
    name: "Client 1 (exemple)",
    role: "Particulier",
    text: "Installation de climatisation réalisée rapidement et proprement. Équipe ponctuelle et de bon conseil.",
    rating: 5,
  },
  {
    name: "Client 2 (exemple)",
    role: "Gérant de commerce",
    text: "Système de caméras installé dans mon magasin, je peux tout surveiller depuis mon téléphone. Très satisfait.",
    rating: 5,
  },
  {
    name: "Client 3 (exemple)",
    role: "Propriétaire de villa",
    text: "Panneaux solaires et entretien de la piscine : un seul prestataire sérieux pour tout. Je recommande.",
    rating: 5,
  },
];

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

export const contactSection = {
  eyebrow: "Contact",
  title: "Demandez votre devis gratuit",
  subtitle:
    "Remplissez le formulaire : votre demande sera envoyée directement sur notre WhatsApp. Vous pouvez aussi nous appeler.",
  form: {
    name: "Nom complet",
    namePlaceholder: "Votre nom",
    phone: "Téléphone",
    phonePlaceholder: "06 00 00 00 00",
    email: "Email (facultatif)",
    emailPlaceholder: "vous@exemple.com",
    service: "Service souhaité",
    servicePlaceholder: "Choisissez un service",
    message: "Message",
    messagePlaceholder: "Décrivez votre besoin (type de travaux, lieu, délais…)",
    submit: "Envoyer via WhatsApp",
    success: "WhatsApp s'est ouvert avec votre message. Il ne vous reste plus qu'à l'envoyer.",
    errors: {
      name: "Veuillez indiquer votre nom.",
      phone: "Veuillez indiquer un numéro de téléphone valide.",
      email: "Adresse email invalide.",
      service: "Veuillez choisir un service.",
      message: "Votre message doit contenir au moins 10 caractères.",
    },
    whatsappIntro: "Bonjour DK Technologies, je souhaite un devis.",
  },
  cards: {
    phone: "Téléphone",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappText: "Écrivez-nous",
    location: "Localisation",
    hours: "Horaires",
  },
  mapTitle: "Localisation de DK Technologies sur Google Maps",
};

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export const footer = {
  description:
    "Entreprise marocaine de travaux techniques : électricité, plomberie, vidéosurveillance, climatisation, piscine, réseau et énergie solaire.",
  servicesTitle: "Services",
  contactTitle: "Contact",
  linksTitle: "Navigation",
  rights: "Tous droits réservés.",
};

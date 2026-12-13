import type { Dictionary } from "./types";

/** Textes du site en FRANÇAIS (servi sous /fr). */
export const fr: Dictionary = {
  meta: { htmlLang: "fr", dir: "ltr", ogLocale: "fr_MA" },

  company: {
    manager: "Mohammed Doukkali",
    managerTitle: "Gérant",
    country: "Maroc",
    city: "Ville", // TODO: ville réelle
    location: "Ville, Maroc",
    hours: "Lun – Sam : 8h30 – 19h00",
    tagline: "Vos solutions techniques, de A à Z",
    shortDescription:
      "Électricité générale et industrielle, plomberie, domotique, vidéosurveillance, climatisation, piscine, réseau et énergie solaire : une seule entreprise pour tous vos travaux techniques au Maroc, pour les maisons, les maisons intelligentes et les entreprises.",
  },

  whatsapp: {
    default: "Bonjour DK Technologies, je souhaite obtenir un devis.",
    service: (t) => `Bonjour DK Technologies, je souhaite obtenir un devis pour : ${t}.`,
  },

  seo: {
    title: "DK Technologies | Électricité, Plomberie, Domotique, Climatisation, Solaire au Maroc",
    description:
      "DK Technologies : électricité générale et industrielle, plomberie, domotique (maison intelligente), installation de caméras de surveillance, climatisation, piscine, réseau informatique et énergie solaire au Maroc, pour particuliers, maisons intelligentes et entreprises. Devis gratuit, intervention rapide.",
    keywords: [
      "électricien Maroc",
      "électricité industrielle Maroc",
      "plombier Maroc",
      "domotique Maroc",
      "maison intelligente",
      "climatisation industrielle",
      "plomberie industrielle",
      "installation caméras surveillance",
      "climatisation Maroc",
      "piscine",
      "câblage réseau",
      "panneaux solaires Maroc",
      "DK Technologies",
    ],
    serviceTitleSuffix: "au Maroc",
    serviceDescriptionSuffix: "Devis gratuit avec DK Technologies.",
  },

  navLinks: [
    { label: "Accueil", hash: "#accueil" },
    { label: "Services", hash: "#services" },
    { label: "À propos", hash: "#a-propos" },
    { label: "Réalisations", hash: "#realisations" },
    { label: "Contact", hash: "#contact" },
  ],

  ui: {
    call: "Appeler",
    callUs: "Appelez-nous",
    quote: "Demander un devis",
    whatsapp: "WhatsApp",
    gmail: "Gmail",
    learnMore: "En savoir plus",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menu: "Menu",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    skipToContent: "Aller au contenu",
    whatsappFloat: "Discuter sur WhatsApp",
    backHome: "Retour à l'accueil",
    allServices: "Tous nos services",
    otherServices: "Nos autres services",
    included: "Ce que nous proposons",
    home: "Accueil",
    services: "Services",
    filterLabel: "Filtrer les réalisations par service",
    statsLabel: "Chiffres clés",
    language: "Langue",
    quoteOpen: "« ",
    quoteClose: " »",
    rating: (n) => `Note : ${n} sur 5`,
    notFoundTitle: "Page introuvable",
    notFoundText: "La page que vous recherchez n'existe pas ou a été déplacée.",
    sectorsTitle: "Où nous intervenons",
    sectors: { home: "Maisons", smart: "Maisons intelligentes", industrial: "Ateliers industriels" },
  },

  hero: {
    eyebrow: "Entreprise multiservices au Maroc pour maisons, maisons intelligentes et ateliers industriels",
    title: "Vos solutions techniques, de A à Z",
    subtitle:
      "Électricité, plomberie et climatisation résidentielles et industrielles, domotique, caméras de surveillance, piscine, réseau informatique et énergie solaire : un seul interlocuteur pour les maisons, les maisons intelligentes, les entreprises et les ateliers industriels.",
    badges: [
      { icon: "Clock", label: "Intervention rapide" },
      { icon: "BadgeCheck", label: "Devis gratuit" },
      { icon: "ShieldCheck", label: "Travail garanti" },
      { icon: "Factory", label: "Résidentiel et industriel" },
    ],
    welcome: {
      title: "Bienvenue dans le monde de la qualité et du professionnalisme !",
      question: "Vous cherchez des services fiables, de grande qualité et à des prix raisonnables ?",
      text: "Nous vous proposons des solutions professionnelles, avec un engagement de qualité, de précision et de respect des délais.",
      values: ["Qualité", "Confiance", "Professionnalisme"],
    },
  },

  servicesSection: {
    eyebrow: "Nos services",
    title: "8 spécialités, une seule équipe",
    subtitle:
      "Des techniciens qualifiés pour l'installation, l'entretien et le dépannage de vos équipements, dans les maisons, les maisons intelligentes, les entreprises et les ateliers industriels.",
  },

  services: [
    {
      slug: "electricite",
      title: "Électricité",
      icon: "Zap",
      short:
        "Électricité générale : résidentielle, tertiaire et industrielle. Installation, mise aux normes et dépannage pour particuliers et entreprises.",
      description:
        "Nos électriciens interviennent sur tous types de bâtiments : maisons, appartements, bureaux, commerces, usines et ateliers. Installations neuves, rénovations ou dépannages, nous assurons un travail propre, sécurisé et conforme aux normes en vigueur.",
      features: [
        "Installation électrique complète (neuf et rénovation)",
        "Électricité industrielle : armoires, tableaux de puissance, moteurs",
        "Mise aux normes et remplacement de tableaux électriques",
        "Éclairage intérieur et extérieur, LED",
        "Prises, interrupteurs et circuits spécialisés",
        "Recherche de pannes et dépannage rapide",
        "Installation de groupes électrogènes et onduleurs",
      ],
      image: "/images/services/electricite.jpg",
      sectors: {
        home: "Installation complète, mise aux normes, éclairage et dépannage pour maisons, appartements et villas.",
        smart: "Câblage prévu pour la domotique : éclairage intelligent, prises et tableaux connectés.",
        industrial: "Armoires et tableaux de puissance, alimentation des machines et moteurs, éclairage d'ateliers et d'usines.",
      },
    },
    {
      slug: "plomberie",
      title: "Plomberie",
      icon: "Wrench",
      short:
        "Plomberie générale pour particuliers et entreprises : réseaux d'eau, sanitaire, fuites et chauffe-eau.",
      description:
        "Des logements aux locaux professionnels et industriels, nous prenons en charge l'ensemble de vos travaux de plomberie : réseaux d'alimentation et d'évacuation, installation, remplacement et réparation, avec du matériel de qualité pour éviter les mauvaises surprises.",
      features: [
        "Réseaux d'eau pour logements, bureaux et sites industriels",
        "Installation et rénovation sanitaire",
        "Détection et réparation de fuites",
        "Installation et entretien de chauffe-eau",
        "Débouchage de canalisations",
        "Raccordement d'électroménager",
        "Pose de surpresseurs et pompes",
      ],
      image: "/images/services/plomberie-dk.jpg",
      sectors: {
        home: "Réseaux d'eau, sanitaires, chauffe-eau et réparation de fuites pour votre logement.",
        smart: "Détecteurs de fuite, vannes motorisées et chauffe-eau pilotés depuis votre smartphone.",
        industrial: "Réseaux d'eau pour usines et ateliers, surpresseurs, pompes et tuyauteries techniques.",
      },
    },
    {
      slug: "cameras-surveillance",
      title: "Installation Caméras",
      icon: "Cctv",
      short:
        "Vidéosurveillance HD avec accès à distance sur smartphone, pour maisons, maisons intelligentes et entreprises.",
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
      sectors: {
        home: "Caméras HD, vision nocturne et visiophones pour protéger votre maison et votre famille.",
        smart: "Caméras connectées intégrées à votre maison intelligente, alertes et vidéo en direct sur smartphone.",
        industrial: "Vidéosurveillance de sites industriels, entrepôts et parkings, avec enregistrement continu.",
      },
    },
    {
      slug: "climatisation",
      title: "Climatisation",
      icon: "Snowflake",
      short:
        "Climatisation résidentielle et industrielle : installation, entretien et réparation pour maisons et entreprises.",
      description:
        "Du simple appartement aux bureaux, commerces et sites industriels, nous vous conseillons sur l'équipement le plus adapté à votre espace et à votre budget, puis nous assurons une installation soignée et un entretien régulier pour prolonger la durée de vie de vos appareils.",
      features: [
        "Installation de climatiseurs split, multi-split et gainables",
        "Climatisation industrielle et centralisée (VRV / DRV, armoires, rooftops)",
        "Intégration à la domotique (pilotage à distance)",
        "Entretien et nettoyage périodique",
        "Réparation et diagnostic de pannes",
        "Recharge de gaz réfrigérant",
        "Contrats de maintenance pour professionnels",
      ],
      image: "/images/services/climatisation.jpg",
      sectors: {
        home: "Climatiseurs split et multi-split pour chambres, salons et appartements.",
        smart: "Climatisation pilotée à distance et programmée selon vos horaires, via la domotique.",
        industrial: "Climatisation centralisée VRV / DRV, rooftops et refroidissement de locaux techniques et ateliers.",
      },
    },
    {
      slug: "piscine",
      title: "Piscine",
      icon: "Waves",
      short:
        "Équipement, filtration et entretien de piscines pour villas, hôtels et résidences, avec pilotage connecté possible.",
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
      sectors: {
        home: "Pompes, filtration, éclairage LED et entretien pour les piscines de maisons et villas.",
        smart: "Piscine connectée : filtration, éclairage et traitement de l'eau commandés depuis votre smartphone.",
        industrial: "Locaux techniques, pompes et traitement de l'eau pour bassins d'hôtels, résidences et complexes.",
      },
    },
    {
      slug: "reseau-informatique",
      title: "Réseau",
      icon: "Network",
      short:
        "Câblage, Wi-Fi et baies de brassage pour entreprises, maisons et maisons intelligentes.",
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
      sectors: {
        home: "Wi-Fi dans toutes les pièces et câblage RJ45 pour une connexion fiable à la maison.",
        smart: "Réseau solide pour tous vos objets connectés : caméras, domotique, TV et assistants vocaux.",
        industrial: "Câblage structuré et fibre pour usines et entrepôts, baies de brassage et Wi-Fi industriel.",
      },
    },
    {
      slug: "energie-solaire",
      title: "Énergie Solaire",
      icon: "SolarPanel",
      short:
        "Solaire résidentiel et industriel : panneaux, pompage et chauffe-eau pour maisons, entreprises et exploitations.",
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
      sectors: {
        home: "Panneaux solaires et chauffe-eau solaires pour réduire la facture d'électricité de votre maison.",
        smart: "Production solaire, batteries et consommation suivies en temps réel sur votre smartphone.",
        industrial: "Centrales solaires pour usines et exploitations agricoles, pompage solaire et autoconsommation.",
      },
    },
    {
      slug: "domotique",
      title: "Domotique",
      icon: "HouseWifi",
      short:
        "Maison intelligente : pilotez éclairage, volets, climatisation et sécurité depuis votre smartphone.",
      description:
        "Rendez votre maison, votre villa ou vos bureaux intelligents. Nous installons et programmons des systèmes domotiques qui automatisent l'éclairage, les volets, la climatisation et la sécurité, pour plus de confort, de sécurité et d'économies d'énergie.",
      features: [
        "Éclairage intelligent et scénarios d'ambiance",
        "Volets roulants, rideaux et portails motorisés",
        "Pilotage de la climatisation et du chauffage",
        "Alarme, détecteurs et serrures connectées",
        "Contrôle à distance sur smartphone et commande vocale",
        "Programmation et suivi de la consommation d'énergie",
      ],
      image: "/images/services/domotique-homme.jpg",
      sectors: {
        home: "Volets, portails, éclairage et alarme automatisés pour plus de confort au quotidien.",
        smart: "Maison intelligente complète : scénarios, commande vocale et contrôle à distance de tous vos équipements.",
        industrial: "Automatisation et supervision de bâtiments industriels : éclairage, accès, énergie et alarmes.",
      },
    },
  ],

  about: {
    eyebrow: "À propos",
    title: "Pourquoi nous choisir ?",
    intro:
      "DK Technologies accompagne les particuliers, les propriétaires de maisons intelligentes et les entreprises dans tous leurs travaux techniques, du résidentiel à l'industriel. Sous la direction de Mohammed Doukkali, notre équipe réunit plusieurs corps de métier pour vous offrir un service complet, de l'étude jusqu'au service après-vente.",
    points: [
      {
        icon: "Users",
        title: "Expertise multi-métiers",
        text: "Un seul interlocuteur pour l'électricité, la plomberie, les caméras de surveillance, la domotique, la climatisation, la piscine, le réseau informatique et le solaire.",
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
    clientsTitle: "Nous intervenons pour",
    clients: [
      { icon: "Building2", label: "Entreprises et bureaux" },
      { icon: "Factory", label: "Usines et sites industriels" },
      { icon: "HouseWifi", label: "Maisons intelligentes" },
      { icon: "House", label: "Villas" },
      { icon: "Building2", label: "Appartements" },
      { icon: "BedDouble", label: "Appartements meublés" },
      { icon: "Store", label: "Commerces et restaurants" },
      { icon: "Hotel", label: "Hôtels et riads" },
      { icon: "Tractor", label: "Exploitations agricoles" },
    ],
  },

  processSection: {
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
  },

  projectsSection: {
    eyebrow: "Réalisations",
    title: "Quelques-uns de nos chantiers",
    subtitle: "Découvrez un aperçu des installations réalisées par nos équipes.",
    all: "Tous",
  },

  projects: [
    { title: "Installation d'éclairage intérieur", service: "electricite", image: "/images/realisations/chantier-1.jpg" },
    { title: "Installation de panneaux solaires", service: "energie-solaire", image: "/images/realisations/chantier-2.jpg" },
    { title: "Vidéosurveillance d'un commerce", service: "cameras-surveillance", image: "/images/realisations/chantier-3.jpg" },
    { title: "Climatisation de bureaux", service: "climatisation", image: "/images/realisations/chantier-4.jpg" },
    { title: "Entretien de piscine", service: "piscine", image: "/images/realisations/chantier-5.jpg" },
    { title: "Baie de brassage informatique", service: "reseau-informatique", image: "/images/realisations/chantier-6.jpg" },
    { title: "Rénovation de salle de bain", service: "plomberie", image: "/images/realisations/chantier-7.jpg" },
    { title: "Pompage solaire agricole", service: "energie-solaire", image: "/images/realisations/chantier-8.jpg" },
    { title: "Éclairage extérieur LED", service: "electricite", image: "/images/realisations/chantier-9.jpg" },
  ],

  stats: [
    { value: 350, suffix: "+", label: "Projets réalisés" },
    { value: 300, suffix: "+", label: "Clients satisfaits" },
    { value: 10, suffix: "+", label: "Années d'expérience" },
    { value: 8, suffix: "", label: "Spécialités" },
  ],

  testimonialsSection: { eyebrow: "Témoignages", title: "Ils nous ont fait confiance" },

  testimonials: [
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
  ],

  contactSection: {
    eyebrow: "Contact",
    title: "Demandez votre devis gratuit",
    subtitle:
      "Remplissez le formulaire : votre demande sera envoyée directement sur notre WhatsApp. Vous pouvez aussi nous appeler ou nous écrire sur Gmail.",
    form: {
      name: "Nom complet",
      namePlaceholder: "Votre nom",
      phone: "Téléphone",
      phonePlaceholder: "+212 6 00 00 00 00",
      email: "Email (facultatif)",
      emailShort: "Email",
      emailPlaceholder: "vous@exemple.com",
      service: "Service souhaité",
      servicePlaceholder: "Choisissez un service",
      message: "Message",
      messagePlaceholder: "Décrivez votre besoin (type de travaux, lieu, délais…)",
      submit: "Envoyer via WhatsApp",
      success: "WhatsApp s'est ouvert avec votre message. Il ne vous reste plus qu'à l'envoyer.",
      errors: {
        name: "Veuillez indiquer votre nom.",
        phone: "Veuillez indiquer un numéro de téléphone valide (ex. +212 6 12 34 56 78).",
        email: "Adresse email invalide.",
        service: "Veuillez choisir un service.",
        message: "Votre message doit contenir au moins 10 caractères.",
      },
    },
    cards: {
      phone: "Téléphone",
      email: "Email (Gmail)",
      whatsapp: "WhatsApp",
      whatsappText: "Écrivez-nous",
      whatsappScan: "Scannez le QR code pour discuter directement sur WhatsApp",
      location: "Localisation",
      hours: "Horaires",
    },
    mapTitle: "Localisation de DK Technologies sur Google Maps",
    openInMaps: "Ouvrir dans Google Maps",
  },

  footer: {
    description:
      "Entreprise marocaine de travaux techniques : électricité, plomberie et climatisation résidentielles et industrielles, domotique, vidéosurveillance, piscine, réseau et énergie solaire, pour maisons, maisons intelligentes et entreprises.",
    servicesTitle: "Services",
    contactTitle: "Contact",
    linksTitle: "Navigation",
    rights: "Tous droits réservés.",
  },
};

import type { Dictionary } from "./types";

/** Site copy in ENGLISH (served under /en). */
export const en: Dictionary = {
  meta: { htmlLang: "en", dir: "ltr", ogLocale: "en_US" },

  company: {
    manager: "Mohammed Doukkali",
    managerTitle: "General Manager",
    country: "Morocco",
    city: "City", // TODO: real city
    location: "City, Morocco",
    hours: "Mon – Sat: 8:30 am – 7:00 pm",
    tagline: "Your technical solutions, from A to Z",
    shortDescription:
      "Electrical, plumbing, CCTV, air conditioning, swimming pools, networking and solar energy: one company for all your technical work in Morocco.",
  },

  whatsapp: {
    default: "Hello DK Technologies, I would like to get a quote.",
    service: (t) => `Hello DK Technologies, I would like to get a quote for: ${t}.`,
  },

  seo: {
    title: "DK Technologies | Electrical, Plumbing, Air Conditioning & Solar in Morocco",
    description:
      "DK Technologies: electrical work, plumbing, CCTV camera installation, air conditioning, swimming pools, IT networking and solar energy in Morocco. Free quote, fast service.",
    keywords: [
      "electrician Morocco",
      "plumber Morocco",
      "CCTV installation",
      "air conditioning Morocco",
      "swimming pool maintenance",
      "network cabling",
      "solar panels Morocco",
      "DK Technologies",
    ],
    serviceTitleSuffix: "in Morocco",
    serviceDescriptionSuffix: "Free quote with DK Technologies.",
  },

  navLinks: [
    { label: "Home", hash: "#accueil" },
    { label: "Services", hash: "#services" },
    { label: "About", hash: "#a-propos" },
    { label: "Projects", hash: "#realisations" },
    { label: "Contact", hash: "#contact" },
  ],

  ui: {
    call: "Call",
    callUs: "Call us",
    quote: "Get a quote",
    whatsapp: "WhatsApp",
    gmail: "Gmail",
    learnMore: "Learn more",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    skipToContent: "Skip to content",
    whatsappFloat: "Chat on WhatsApp",
    backHome: "Back to home",
    allServices: "All our services",
    otherServices: "Our other services",
    included: "What we offer",
    home: "Home",
    services: "Services",
    filterLabel: "Filter projects by service",
    statsLabel: "Key figures",
    language: "Language",
    quoteOpen: "“",
    quoteClose: "”",
    rating: (n) => `Rating: ${n} out of 5`,
    notFoundTitle: "Page not found",
    notFoundText: "The page you are looking for doesn't exist or has been moved.",
  },

  hero: {
    eyebrow: "Multi-service company in Morocco",
    title: "Your technical solutions, from A to Z",
    subtitle:
      "Electrical, plumbing, security cameras, air conditioning, swimming pools, IT networking and solar energy: a single point of contact for companies, villas, apartments, furnished apartments, shops and hotels.",
    badges: [
      { icon: "Clock", label: "Fast response" },
      { icon: "BadgeCheck", label: "Free quote" },
      { icon: "ShieldCheck", label: "Guaranteed work" },
    ],
  },

  servicesSection: {
    eyebrow: "Our services",
    title: "7 specialties, one team",
    subtitle: "Qualified technicians to install, maintain and repair your equipment.",
  },

  services: [
    {
      slug: "electricite",
      title: "Electrical",
      icon: "Zap",
      short:
        "Electrical installation, code compliance upgrades and repairs for houses, apartments and commercial premises.",
      description:
        "Our electricians handle new installations and renovations in line with current standards. From a simple repair to fully equipping a building, we deliver clean, safe and lasting work.",
      features: [
        "Complete electrical installation (new build and renovation)",
        "Code compliance and electrical panel replacement",
        "Indoor, outdoor and LED lighting",
        "Sockets, switches and dedicated circuits",
        "Fault finding and fast repairs",
        "Generator and UPS installation",
      ],
      image: "/images/services/electricite.jpg",
    },
    {
      slug: "plomberie",
      title: "Plumbing",
      icon: "Wrench",
      short: "Sanitary installation, leak repair and water heaters, with a fast response.",
      description:
        "From the bathroom to the kitchen, we take care of all your plumbing work: installation, replacement and repair, using quality materials to avoid unpleasant surprises.",
      features: [
        "Sanitary installation and renovation",
        "Leak detection and repair",
        "Water heater installation and servicing",
        "Drain unblocking",
        "Appliance connection",
        "Pump and booster installation",
      ],
      image: "/images/services/plomberie.jpg",
    },
    {
      slug: "cameras-surveillance",
      title: "CCTV Cameras",
      icon: "Cctv",
      short:
        "HD video surveillance systems with remote viewing on your smartphone, to protect your property and premises.",
      description:
        "Protect your home, shop or business with a video surveillance system tailored to your needs. We survey your site, install the cameras and set up remote viewing on your phone.",
      features: [
        "Site survey and camera placement advice",
        "HD IP and analog cameras with night vision",
        "NVR / DVR recorders and storage",
        "Remote viewing on smartphone",
        "Intercoms and video door phones",
        "Maintenance and expansion of existing systems",
      ],
      image: "/images/services/cameras-surveillance.jpg",
    },
    {
      slug: "climatisation",
      title: "Air Conditioning",
      icon: "Snowflake",
      short: "Air conditioner installation, servicing and repair for year-round comfort.",
      description:
        "We help you choose the equipment best suited to your space and budget, then provide a careful installation and regular servicing to extend the life of your units.",
      features: [
        "Split, multi-split and ducted AC installation",
        "Periodic servicing and cleaning",
        "Repairs and fault diagnosis",
        "Refrigerant gas recharge",
        "Maintenance contracts for businesses",
      ],
      image: "/images/services/climatisation.jpg",
    },
    {
      slug: "piscine",
      title: "Swimming Pools",
      icon: "Waves",
      short:
        "Pool equipment, filtration and maintenance for healthy water and reliable installations.",
      description:
        "We install and maintain your pool's technical equipment: pumps, filtration, lighting and water treatment, so you can enjoy clear water with peace of mind.",
      features: [
        "Pump and filtration system installation",
        "Underwater LED lighting",
        "Water treatment and salt chlorinators",
        "Plant room and connections",
        "Regular maintenance and seasonal start-up",
        "Equipment repairs",
      ],
      image: "/images/services/piscine.jpg",
    },
    {
      slug: "reseau-informatique",
      title: "Networking",
      icon: "Network",
      short: "IT cabling, Wi-Fi and network racks for fast, stable networks.",
      description:
        "We design and install the network infrastructure of your offices, shops and homes: structured cabling, high-performance Wi-Fi and active equipment, for a reliable connection everywhere.",
      features: [
        "Structured cabling (RJ45, fiber optic)",
        "Network rack installation and organization",
        "Professional Wi-Fi with full coverage",
        "Router and switch configuration",
        "Testing, certification and labeling",
      ],
      image: "/images/services/reseau-informatique.jpg",
    },
    {
      slug: "energie-solaire",
      title: "Solar Energy",
      icon: "SolarPanel",
      short:
        "Photovoltaic panels, solar pumping and solar water heaters to cut your bills for good.",
      description:
        "Make the most of Morocco's exceptional sunshine. We size and install your solar system, grid-tied or off-grid, to lower your electricity bills and increase your energy independence.",
      features: [
        "Study and sizing of your installation",
        "Photovoltaic panels (grid-tied, hybrid, off-grid)",
        "Solar pumping for agriculture",
        "Solar water heaters",
        "Batteries and inverters",
        "Panel maintenance and cleaning",
      ],
      image: "/images/services/energie-solaire.jpg",
    },
  ],

  about: {
    eyebrow: "About us",
    title: "Why choose us?",
    intro:
      "DK Technologies supports homeowners and businesses with all their technical work. Led by Mohammed Doukkali, our team brings several trades together to offer you a complete service, from the initial study to after-sales support.",
    points: [
      {
        icon: "Users",
        title: "Multi-trade expertise",
        text: "One point of contact for electrical, plumbing, air conditioning, solar and more.",
      },
      {
        icon: "BadgeCheck",
        title: "Quality equipment",
        text: "We work with reliable equipment and trusted brands for long-lasting installations.",
      },
      {
        icon: "Tag",
        title: "Transparent pricing",
        text: "A clear, detailed quote, free and with no obligation, with no hidden costs.",
      },
      {
        icon: "Headset",
        title: "After-sales service",
        text: "We remain available after installation for maintenance, adjustments and repairs.",
      },
    ],
    clientsTitle: "We work with",
    clients: [
      { icon: "Building2", label: "Companies and offices" },
      { icon: "House", label: "Villas" },
      { icon: "Building2", label: "Apartments" },
      { icon: "BedDouble", label: "Furnished apartments" },
      { icon: "Store", label: "Shops and restaurants" },
      { icon: "Hotel", label: "Hotels and riads" },
      { icon: "Tractor", label: "Farms" },
    ],
  },

  processSection: {
    eyebrow: "How we work",
    title: "A simple, clear process",
    steps: [
      {
        icon: "Phone",
        title: "Contact",
        text: "Call us or message us on WhatsApp to tell us what you need.",
      },
      {
        icon: "ClipboardList",
        title: "Assessment / Quote",
        text: "We study your project on site and give you a free, detailed quote.",
      },
      {
        icon: "HardHat",
        title: "Installation",
        text: "Our technicians carry out the work on schedule, with care and in complete safety.",
      },
      {
        icon: "ShieldCheck",
        title: "Follow-up",
        text: "We check that everything works properly and provide maintenance and after-sales service.",
      },
    ],
  },

  projectsSection: {
    eyebrow: "Our projects",
    title: "Some of our work",
    subtitle: "A glimpse of the installations completed by our teams.",
    all: "All",
  },

  projects: [
    { title: "Indoor lighting installation", service: "electricite", image: "/images/realisations/chantier-1.jpg" },
    { title: "Solar panel installation", service: "energie-solaire", image: "/images/realisations/chantier-2.jpg" },
    { title: "CCTV for a retail shop", service: "cameras-surveillance", image: "/images/realisations/chantier-3.jpg" },
    { title: "Office air conditioning", service: "climatisation", image: "/images/realisations/chantier-4.jpg" },
    { title: "Pool maintenance", service: "piscine", image: "/images/realisations/chantier-5.jpg" },
    { title: "IT network rack", service: "reseau-informatique", image: "/images/realisations/chantier-6.jpg" },
    { title: "Bathroom renovation", service: "plomberie", image: "/images/realisations/chantier-7.jpg" },
    { title: "Agricultural solar pumping", service: "energie-solaire", image: "/images/realisations/chantier-8.jpg" },
    { title: "Outdoor LED lighting", service: "electricite", image: "/images/realisations/chantier-9.jpg" },
  ],

  stats: [
    { value: 350, suffix: "+", label: "Completed projects" },
    { value: 300, suffix: "+", label: "Satisfied clients" },
    { value: 10, suffix: "+", label: "Years of experience" },
    { value: 7, suffix: "", label: "Specialties" },
  ],

  testimonialsSection: { eyebrow: "Testimonials", title: "They trusted us" },

  testimonials: [
    {
      name: "Client 1 (example)",
      role: "Homeowner",
      text: "Air conditioning installed quickly and cleanly. A punctual team that gives good advice.",
      rating: 5,
    },
    {
      name: "Client 2 (example)",
      role: "Shop manager",
      text: "Camera system installed in my store, and I can monitor everything from my phone. Very satisfied.",
      rating: 5,
    },
    {
      name: "Client 3 (example)",
      role: "Villa owner",
      text: "Solar panels and pool maintenance: one reliable provider for everything. Highly recommended.",
      rating: 5,
    },
  ],

  contactSection: {
    eyebrow: "Contact",
    title: "Request your free quote",
    subtitle:
      "Fill in the form and your request will be sent straight to our WhatsApp. You can also call us or write to us on Gmail.",
    form: {
      name: "Full name",
      namePlaceholder: "Your name",
      phone: "Phone",
      phonePlaceholder: "+212 6 00 00 00 00",
      email: "Email (optional)",
      emailShort: "Email",
      emailPlaceholder: "you@example.com",
      service: "Service needed",
      servicePlaceholder: "Choose a service",
      message: "Message",
      messagePlaceholder: "Describe what you need (type of work, location, timeline…)",
      submit: "Send via WhatsApp",
      success: "WhatsApp has opened with your message. Just tap send.",
      errors: {
        name: "Please enter your name.",
        phone: "Please enter a valid phone number (e.g. +212 6 12 34 56 78).",
        email: "Invalid email address.",
        service: "Please choose a service.",
        message: "Your message must contain at least 10 characters.",
      },
    },
    cards: {
      phone: "Phone",
      email: "Email (Gmail)",
      whatsapp: "WhatsApp",
      whatsappText: "Message us",
      location: "Location",
      hours: "Opening hours",
    },
    mapTitle: "DK Technologies location on Google Maps",
  },

  footer: {
    description:
      "Moroccan technical services company: electrical, plumbing, CCTV, air conditioning, swimming pools, networking and solar energy.",
    servicesTitle: "Services",
    contactTitle: "Contact",
    linksTitle: "Quick links",
    rights: "All rights reserved.",
  },
};

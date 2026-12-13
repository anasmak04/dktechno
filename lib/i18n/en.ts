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
      "General and industrial electrical work, plumbing, home automation, CCTV, air conditioning, swimming pools, networking and solar energy: one company for all your technical work in Morocco, for homes, smart homes and businesses.",
  },

  whatsapp: {
    default: "Hello DK Technologies, I would like to get a quote.",
    service: (t) => `Hello DK Technologies, I would like to get a quote for: ${t}.`,
  },

  seo: {
    title: "DK Technologies | Electrical, Plumbing, Smart Home, Air Conditioning & Solar in Morocco",
    description:
      "DK Technologies: general and industrial electrical work, plumbing, home automation (smart home), CCTV camera installation, air conditioning, swimming pools, IT networking and solar energy in Morocco, for homes, smart homes and businesses. Free quote, fast service.",
    keywords: [
      "electrician Morocco",
      "industrial electrical Morocco",
      "plumber Morocco",
      "home automation Morocco",
      "smart home",
      "industrial air conditioning",
      "industrial plumbing",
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
    sectorsTitle: "Where we work",
    sectors: { home: "Homes", smart: "Smart homes", industrial: "Industrial workshops" },
  },

  hero: {
    eyebrow: "Multi-service company in Morocco for homes, smart homes and industrial workshops",
    title: "Your technical solutions, from A to Z",
    subtitle:
      "Residential and industrial electrical, plumbing and air conditioning, home automation, security cameras, swimming pools, IT networking and solar energy: a single point of contact for homes, smart homes, companies and industrial workshops.",
    badges: [
      { icon: "Clock", label: "Fast response" },
      { icon: "BadgeCheck", label: "Free quote" },
      { icon: "ShieldCheck", label: "Guaranteed work" },
      { icon: "Factory", label: "Residential & industrial" },
    ],
    welcome: {
      title: "Welcome to the world of quality and professionalism!",
      question: "Looking for reliable, high-quality services at fair prices?",
      text: "We deliver professional solutions, with a commitment to quality, precision and meeting deadlines.",
      values: ["Quality", "Trust", "Professionalism"],
    },
  },

  servicesSection: {
    eyebrow: "Our services",
    title: "8 specialties, one team",
    subtitle:
      "Qualified technicians to install, maintain and repair your equipment in homes, smart homes, businesses and industrial workshops.",
  },

  services: [
    {
      slug: "electricite",
      title: "Electrical",
      icon: "Zap",
      short:
        "General electrical work: residential, commercial and industrial. Installation, code compliance and repairs for homes and businesses.",
      description:
        "Our electricians work on every type of building: houses, apartments, offices, shops, factories and workshops. New installations, renovations or repairs, we deliver clean, safe work that meets current standards.",
      features: [
        "Complete electrical installation (new build and renovation)",
        "Industrial electrical work: control cabinets, power panels, motors",
        "Code compliance and electrical panel replacement",
        "Indoor, outdoor and LED lighting",
        "Sockets, switches and dedicated circuits",
        "Fault finding and fast repairs",
        "Generator and UPS installation",
      ],
      image: "/images/services/electricite.jpg",
      sectors: {
        home: "Complete wiring, safety upgrades, lighting and repairs for houses, apartments and villas.",
        smart: "Wiring ready for home automation: smart lighting, connected sockets and panels.",
        industrial: "Power cabinets and switchboards, machine and motor supply, lighting for workshops and factories.",
      },
    },
    {
      slug: "plomberie",
      title: "Plumbing",
      icon: "Wrench",
      short:
        "General plumbing for homes and businesses: water networks, sanitary fixtures, leaks and water heaters.",
      description:
        "From homes to commercial and industrial premises, we take care of all your plumbing work: water supply and drainage networks, installation, replacement and repair, using quality materials to avoid unpleasant surprises.",
      features: [
        "Water networks for homes, offices and industrial sites",
        "Sanitary installation and renovation",
        "Leak detection and repair",
        "Water heater installation and servicing",
        "Drain unblocking",
        "Appliance connection",
        "Pump and booster installation",
      ],
      image: "/images/services/plomberie-dk.jpg",
      sectors: {
        home: "Water networks, bathrooms, water heaters and leak repairs for your home.",
        smart: "Leak detectors, motorised valves and water heaters controlled from your smartphone.",
        industrial: "Water networks for factories and workshops, booster sets, pumps and technical piping.",
      },
    },
    {
      slug: "cameras-surveillance",
      title: "CCTV Cameras",
      icon: "Cctv",
      short:
        "HD video surveillance with remote viewing on your smartphone, for homes, smart homes and businesses.",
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
      sectors: {
        home: "HD cameras, night vision and video door phones to protect your home and family.",
        smart: "Connected cameras integrated into your smart home, with alerts and live video on your phone.",
        industrial: "CCTV for industrial sites, warehouses and car parks, with continuous recording.",
      },
    },
    {
      slug: "climatisation",
      title: "Air Conditioning",
      icon: "Snowflake",
      short:
        "Residential and industrial air conditioning: installation, servicing and repair for homes and businesses.",
      description:
        "From a single apartment to offices, shops and industrial sites, we help you choose the equipment best suited to your space and budget, then provide a careful installation and regular servicing to extend the life of your units.",
      features: [
        "Split, multi-split and ducted AC installation",
        "Industrial and central air conditioning (VRF, cabinets, rooftop units)",
        "Smart home integration (remote control)",
        "Periodic servicing and cleaning",
        "Repairs and fault diagnosis",
        "Refrigerant gas recharge",
        "Maintenance contracts for businesses",
      ],
      image: "/images/services/climatisation.jpg",
      sectors: {
        home: "Split and multi-split air conditioners for bedrooms, living rooms and apartments.",
        smart: "Air conditioning controlled remotely and scheduled to your routine through home automation.",
        industrial: "Central VRV / VRF systems, rooftop units and cooling for technical rooms and workshops.",
      },
    },
    {
      slug: "piscine",
      title: "Swimming Pools",
      icon: "Waves",
      short:
        "Pool equipment, filtration and maintenance for villas, hotels and residences, with optional smart control.",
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
      sectors: {
        home: "Pumps, filtration, LED lighting and maintenance for house and villa pools.",
        smart: "Connected pool: filtration, lighting and water treatment controlled from your smartphone.",
        industrial: "Plant rooms, pumps and water treatment for hotel, residence and complex pools.",
      },
    },
    {
      slug: "reseau-informatique",
      title: "Networking",
      icon: "Network",
      short: "Cabling, Wi-Fi and network racks for businesses, homes and smart homes.",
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
      sectors: {
        home: "Wi-Fi in every room and RJ45 cabling for a reliable connection at home.",
        smart: "A solid network for all your connected devices: cameras, automation, TV and voice assistants.",
        industrial: "Structured cabling and fibre for factories and warehouses, network racks and industrial Wi-Fi.",
      },
    },
    {
      slug: "energie-solaire",
      title: "Solar Energy",
      icon: "SolarPanel",
      short:
        "Residential and industrial solar: panels, pumping and water heaters for homes, businesses and farms.",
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
      sectors: {
        home: "Solar panels and solar water heaters to cut your home's electricity bill.",
        smart: "Solar production, batteries and consumption monitored in real time on your phone.",
        industrial: "Solar plants for factories and farms, solar pumping and self-consumption systems.",
      },
    },
    {
      slug: "domotique",
      title: "Smart Home",
      icon: "HouseWifi",
      short:
        "Home automation: control lighting, shutters, air conditioning and security from your smartphone.",
      description:
        "Make your home, villa or offices smart. We install and program home automation systems that automate lighting, shutters, air conditioning and security, for more comfort, safety and energy savings.",
      features: [
        "Smart lighting and mood scenes",
        "Motorized shutters, curtains and gates",
        "Air conditioning and heating control",
        "Alarms, sensors and smart locks",
        "Remote control from your smartphone and voice commands",
        "Scheduling and energy consumption monitoring",
      ],
      image: "/images/services/domotique-homme.jpg",
      sectors: {
        home: "Automated shutters, gates, lighting and alarms for everyday comfort.",
        smart: "A complete smart home: scenes, voice control and remote control of all your devices.",
        industrial: "Automation and monitoring of industrial buildings: lighting, access, energy and alarms.",
      },
    },
  ],

  about: {
    eyebrow: "About us",
    title: "Why choose us?",
    intro:
      "DK Technologies supports homeowners, smart home owners and businesses with all their technical work, from residential to industrial. Led by Mohammed Doukkali, our team brings several trades together to offer you a complete service, from the initial study to after-sales support.",
    points: [
      {
        icon: "Users",
        title: "Multi-trade expertise",
        text: "One point of contact for electrical, plumbing, security cameras, smart home, air conditioning, swimming pools, IT networking and solar.",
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
      { icon: "Factory", label: "Factories and industrial sites" },
      { icon: "HouseWifi", label: "Smart homes" },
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
    { value: 8, suffix: "", label: "Specialties" },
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
      whatsappScan: "Scan the QR code to chat with us directly on WhatsApp",
      location: "Location",
      hours: "Opening hours",
    },
    mapTitle: "DK Technologies location on Google Maps",
    openInMaps: "Open in Google Maps",
  },

  footer: {
    description:
      "Moroccan technical services company: residential and industrial electrical, plumbing and air conditioning, smart home, CCTV, swimming pools, networking and solar energy, for homes, smart homes and businesses.",
    servicesTitle: "Services",
    contactTitle: "Contact",
    linksTitle: "Quick links",
    rights: "All rights reserved.",
  },
};

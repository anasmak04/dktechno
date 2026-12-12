/**
 * DK Technologies — contenu et configuration du site (version ARABE, RTL).
 *
 * Tout le texte du site est centralisé ici.
 * La version française d'origine est conservée dans lib/site-config.fr.ts.
 */

/* -------------------------------------------------------------------------- */
/*  Constantes à modifier facilement                                          */
/* -------------------------------------------------------------------------- */

/** Numéro WhatsApp au format international, sans "+" ni espaces. */
export const WHATSAPP_NUMBER = "212662328269";

/** TODO: remplacer par la ville réelle de l'entreprise (en arabe), ex. "الدار البيضاء". */
export const CITY = "المدينة";

/**
 * URL publique du site (SEO, sitemap, Open Graph).
 * Ordre : variable NEXT_PUBLIC_SITE_URL → URL Vercel automatique → domaine par défaut.
 * TODO: quand le domaine définitif est prêt, définir NEXT_PUBLIC_SITE_URL sur Vercel.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.dktechnologies.ma");

/**
 * TODO: remplacer par le lien "Intégrer une carte" de Google Maps
 * (Google Maps → Partager → Intégrer une carte → copier l'URL du src).
 */
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  "Maroc",
)}&z=6&output=embed`;

/** Indicatif pays proposé par défaut dans le champ téléphone du formulaire. */
export const DEFAULT_DIAL_CODE = "+212";

/* -------------------------------------------------------------------------- */
/*  Entreprise                                                                */
/* -------------------------------------------------------------------------- */

export const company = {
  name: "DK Technologies",
  legalName: "DK TECHNOLOGIES",
  manager: "محمد الدكالي",
  managerLatin: "Mohammed Doukkali",
  managerTitle: "المدير العام",
  country: "المغرب",
  countryCode: "MA",
  city: CITY,
  email: "dktechnologiesw@gmail.com",
  phones: [
    { display: "+212 6 62 32 82 69", tel: "+212662328269" },
    { display: "+212 6 23 63 73 07", tel: "+212623637307" },
  ],
  whatsapp: WHATSAPP_NUMBER,
  hours: "الإثنين – السبت: 8:30 – 19:00",
  tagline: "حلولكم التقنية من الألف إلى الياء",
  shortDescription:
    "كهرباء، ترصيص، كاميرات المراقبة، تكييف الهواء، المسابح، الشبكات المعلوماتية والطاقة الشمسية: شركة واحدة لجميع أشغالكم التقنية بالمغرب.",
} as const;

/** Préfixe un chemin de /public avec le basePath (nécessaire pour next/image sur GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const telHref = (tel: string) => `tel:${tel}`;
export const mailHref = `mailto:${company.email}`;

/** Construit un lien wa.me avec un message pré-rempli. */
export function whatsappHref(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage = "السلام عليكم DK Technologies، أرغب في الحصول على عرض سعر.";

export const serviceWhatsappMessage = (serviceTitle: string) =>
  `السلام عليكم DK Technologies، أرغب في الحصول على عرض سعر لخدمة: ${serviceTitle}.`;

/* -------------------------------------------------------------------------- */
/*  SEO                                                                       */
/* -------------------------------------------------------------------------- */

export const seo = {
  locale: "ar_MA",
  title: "DK Technologies | كهرباء، ترصيص، تكييف وطاقة شمسية بالمغرب",
  titleTemplate: "%s | DK Technologies",
  description:
    "DK Technologies: أشغال الكهرباء، الترصيص، تركيب كاميرات المراقبة، تكييف الهواء، المسابح، الشبكات المعلوماتية والطاقة الشمسية بالمغرب. عرض سعر مجاني وتدخل سريع.",
  keywords: [
    "كهربائي المغرب",
    "ترصيص",
    "تركيب كاميرات المراقبة",
    "تكييف الهواء",
    "صيانة المسابح",
    "كابلاج الشبكات",
    "الطاقة الشمسية المغرب",
    "électricien Maroc",
    "DK Technologies",
  ],
  ogImage: "/images/og.jpg",
  serviceTitleSuffix: "بالمغرب",
  serviceDescriptionSuffix: "عرض سعر مجاني مع DK Technologies.",
};

/* -------------------------------------------------------------------------- */
/*  Navigation & textes d'interface                                           */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: "الرئيسية", href: "/#accueil" },
  { label: "خدماتنا", href: "/#services" },
  { label: "من نحن", href: "/#a-propos" },
  { label: "إنجازاتنا", href: "/#realisations" },
  { label: "اتصل بنا", href: "/#contact" },
] as const;

export const ui = {
  call: "اتصل بنا",
  callUs: "اتصلوا بنا",
  quote: "اطلب عرض سعر",
  whatsapp: "واتساب",
  gmail: "Gmail",
  learnMore: "اعرف المزيد",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  menu: "القائمة",
  mainNav: "القائمة الرئيسية",
  mobileNav: "قائمة الهاتف",
  skipToContent: "الانتقال إلى المحتوى",
  whatsappFloat: "تواصلوا معنا عبر واتساب",
  backHome: "العودة إلى الصفحة الرئيسية",
  allServices: "جميع خدماتنا",
  otherServices: "خدماتنا الأخرى",
  included: "ما نقدمه لكم",
  home: "الرئيسية",
  services: "الخدمات",
  filterLabel: "تصفية الإنجازات حسب الخدمة",
  statsLabel: "أرقام رئيسية",
  rating: (n: number) => `التقييم: ${n} من 5`,
  notFoundTitle: "الصفحة غير موجودة",
  notFoundText: "الصفحة التي تبحثون عنها غير موجودة أو تم نقلها.",
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "شركة متعددة الخدمات بالمغرب",
  title: "حلولكم التقنية من الألف إلى الياء",
  subtitle:
    "كهرباء، ترصيص، كاميرات المراقبة، تكييف الهواء، المسابح، الشبكات المعلوماتية والطاقة الشمسية: مخاطب واحد لجميع مشاريعكم السكنية والمهنية.",
  badges: [
    { icon: "Clock", label: "تدخل سريع" },
    { icon: "BadgeCheck", label: "عرض سعر مجاني" },
    { icon: "ShieldCheck", label: "عمل مضمون" },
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
  eyebrow: "خدماتنا",
  title: "7 تخصصات، فريق واحد",
  subtitle: "تقنيون مؤهلون للتركيب والصيانة وإصلاح أعطال تجهيزاتكم.",
};

export const services: Service[] = [
  {
    slug: "electricite",
    title: "الكهرباء",
    icon: "Zap",
    short: "تركيب ومطابقة المعايير وإصلاح الأعطال الكهربائية للمنازل والشقق والمحلات المهنية.",
    description:
      "يقوم كهربائيونا بإنجاز التركيبات الجديدة وأشغال التجديد وفق المعايير المعمول بها. من إصلاح عطل بسيط إلى تجهيز بناية كاملة، نضمن لكم عملاً نظيفاً وآمناً ودائماً.",
    features: [
      "تركيب كهربائي كامل (بناء جديد وتجديد)",
      "مطابقة المعايير وتغيير اللوحات الكهربائية",
      "الإنارة الداخلية والخارجية وإنارة LED",
      "المقابس والمفاتيح والدوائر الخاصة",
      "البحث عن الأعطال والإصلاح السريع",
      "تركيب المولدات الكهربائية وأجهزة UPS",
    ],
    image: "/images/services/electricite.jpg",
  },
  {
    slug: "plomberie",
    title: "الترصيص",
    icon: "Wrench",
    short: "تركيب التجهيزات الصحية وإصلاح التسربات وسخانات الماء مع تدخل سريع.",
    description:
      "من الحمام إلى المطبخ، نتكفل بجميع أشغال الترصيص: التركيب والاستبدال والإصلاح، باستعمال معدات ذات جودة عالية لتفادي المفاجآت غير السارة.",
    features: [
      "تركيب وتجديد التجهيزات الصحية",
      "كشف وإصلاح تسربات المياه",
      "تركيب وصيانة سخانات الماء",
      "تسليك قنوات الصرف",
      "ربط الأجهزة الكهرومنزلية",
      "تركيب المضخات وأجهزة رفع الضغط",
    ],
    image: "/images/services/plomberie.jpg",
  },
  {
    slug: "cameras-surveillance",
    title: "تركيب الكاميرات",
    icon: "Cctv",
    short:
      "أنظمة مراقبة بالفيديو عالية الدقة مع المشاهدة عن بعد عبر الهاتف لحماية ممتلكاتكم ومحلاتكم.",
    description:
      "احموا منزلكم أو متجركم أو مقاولتكم بنظام مراقبة بالفيديو ملائم. ندرس موقعكم، ونركب الكاميرات، ونضبط المشاهدة عن بعد على هاتفكم.",
    features: [
      "دراسة واستشارة حول أماكن تثبيت الكاميرات",
      "كاميرات IP وتناظرية عالية الدقة مع رؤية ليلية",
      "أجهزة التسجيل NVR / DVR والتخزين",
      "المشاهدة عن بعد عبر الهاتف الذكي",
      "أجهزة الإنتركم والاتصال المرئي",
      "صيانة وتوسيع الأنظمة الموجودة",
    ],
    image: "/images/services/cameras-surveillance.jpg",
  },
  {
    slug: "climatisation",
    title: "التكييف",
    icon: "Snowflake",
    short: "تركيب وصيانة وإصلاح المكيفات لراحة مثالية طوال السنة.",
    description:
      "ننصحكم باختيار الجهاز الأنسب لمساحتكم وميزانيتكم، ثم نضمن تركيباً متقناً وصيانة منتظمة لإطالة عمر أجهزتكم.",
    features: [
      "تركيب مكيفات سبليت، ملتي سبليت ومكيفات القنوات",
      "الصيانة والتنظيف الدوري",
      "الإصلاح وتشخيص الأعطال",
      "شحن غاز التبريد",
      "عقود صيانة للمهنيين",
    ],
    image: "/images/services/climatisation.jpg",
  },
  {
    slug: "piscine",
    title: "المسابح",
    icon: "Waves",
    short: "تجهيز المسابح وأنظمة الترشيح والصيانة لمياه صحية وتجهيزات موثوقة.",
    description:
      "نقوم بتركيب وصيانة التجهيزات التقنية لمسبحكم: المضخات والترشيح والإنارة ومعالجة المياه، لتستمتعوا بمياه صافية براحة بال.",
    features: [
      "تركيب المضخات وأنظمة الترشيح",
      "إنارة LED تحت الماء",
      "معالجة المياه وأجهزة التحليل الكهربائي للملح",
      "الغرفة التقنية والتوصيلات",
      "الصيانة المنتظمة وإعادة التشغيل",
      "إصلاح أعطال التجهيزات",
    ],
    image: "/images/services/piscine.jpg",
  },
  {
    slug: "reseau-informatique",
    title: "الشبكات",
    icon: "Network",
    short: "الكابلاج المعلوماتي وشبكات الواي فاي وخزائن التوزيع لشبكات سريعة ومستقرة.",
    description:
      "نصمم ونركب البنية التحتية لشبكات مكاتبكم ومحلاتكم ومنازلكم: كابلاج منظم، واي فاي عالي الأداء وتجهيزات نشطة، لاتصال موثوق في كل مكان.",
    features: [
      "كابلاج منظم (RJ45، الألياف البصرية)",
      "تركيب وتنظيم خزائن التوزيع (Racks)",
      "واي فاي احترافي وتغطية شاملة",
      "إعداد أجهزة التوجيه (Routers) والمحولات (Switches)",
      "الاختبار والتوثيق ووضع الملصقات",
    ],
    image: "/images/services/reseau-informatique.jpg",
  },
  {
    slug: "energie-solaire",
    title: "الطاقة الشمسية",
    icon: "SolarPanel",
    short: "ألواح كهروضوئية، ضخ بالطاقة الشمسية وسخانات ماء شمسية لتخفيض فواتيركم بشكل دائم.",
    description:
      "استفيدوا من أشعة الشمس الاستثنائية بالمغرب. نقوم بدراسة وتركيب نظامكم الشمسي، المرتبط بالشبكة أو المستقل، لتخفيض فواتير الكهرباء وتحقيق الاستقلالية الطاقية.",
    features: [
      "دراسة وتحديد حجم منشأتكم",
      "ألواح كهروضوئية (مرتبطة بالشبكة، هجينة، مستقلة)",
      "الضخ بالطاقة الشمسية للفلاحة",
      "سخانات الماء الشمسية",
      "البطاريات والمحولات (Onduleurs)",
      "صيانة وتنظيف الألواح",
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
  eyebrow: "من نحن",
  title: "لماذا تختاروننا؟",
  intro:
    "ترافق DK Technologies الخواص والمهنيين في جميع أشغالهم التقنية. تحت إدارة السيد محمد الدكالي، يضم فريقنا عدة تخصصات ليقدم لكم خدمة متكاملة، من الدراسة إلى خدمة ما بعد البيع.",
  points: [
    {
      icon: "Users",
      title: "خبرة متعددة التخصصات",
      text: "مخاطب واحد للكهرباء والترصيص والتكييف والطاقة الشمسية وغيرها.",
    },
    {
      icon: "BadgeCheck",
      title: "معدات عالية الجودة",
      text: "نعمل بتجهيزات موثوقة وعلامات معروفة لضمان منشآت تدوم طويلاً.",
    },
    {
      icon: "Tag",
      title: "أسعار شفافة",
      text: "عرض سعر واضح ومفصل، مجاني وبدون التزام، ودون تكاليف خفية.",
    },
    {
      icon: "Headset",
      title: "خدمة ما بعد البيع",
      text: "نبقى رهن إشارتكم بعد التركيب للصيانة والضبط وإصلاح الأعطال.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  Processus                                                                 */
/* -------------------------------------------------------------------------- */

export const processSection = {
  eyebrow: "طريقة عملنا",
  title: "خطوات بسيطة وواضحة",
  steps: [
    {
      icon: "Phone",
      title: "التواصل",
      text: "اتصلوا بنا أو راسلونا عبر واتساب لوصف حاجتكم.",
    },
    {
      icon: "ClipboardList",
      title: "التشخيص / عرض السعر",
      text: "ندرس مشروعكم في عين المكان ونقدم لكم عرض سعر مجانياً ومفصلاً.",
    },
    {
      icon: "HardHat",
      title: "التركيب",
      text: "ينجز تقنيونا الأشغال في الآجال المحددة، بعناية وفي ظروف آمنة.",
    },
    {
      icon: "ShieldCheck",
      title: "المتابعة",
      text: "نتأكد من حسن الاشتغال ونضمن الصيانة وخدمة ما بعد البيع.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  Réalisations                                                              */
/* -------------------------------------------------------------------------- */

export const projectsSection = {
  eyebrow: "إنجازاتنا",
  title: "بعض من أوراشنا",
  subtitle: "اكتشفوا لمحة عن المنشآت التي أنجزتها فرقنا.",
  all: "الكل",
};

/** TODO: remplacer les images dans /public/images/realisations/ par de vraies photos de chantiers. */
export const projects: { title: string; service: string; image: string }[] = [
  {
    title: "لوحة كهربائية سكنية",
    service: "electricite",
    image: "/images/realisations/projet-1.jpg",
  },
  {
    title: "تركيب ألواح شمسية",
    service: "energie-solaire",
    image: "/images/realisations/projet-2.jpg",
  },
  {
    title: "مراقبة بالفيديو لمحل تجاري",
    service: "cameras-surveillance",
    image: "/images/realisations/projet-3.jpg",
  },
  { title: "تكييف مكاتب", service: "climatisation", image: "/images/realisations/projet-4.jpg" },
  { title: "غرفة تقنية لمسبح", service: "piscine", image: "/images/realisations/projet-5.jpg" },
  {
    title: "خزانة توزيع معلوماتية",
    service: "reseau-informatique",
    image: "/images/realisations/projet-6.jpg",
  },
  { title: "تجديد حمام", service: "plomberie", image: "/images/realisations/projet-7.jpg" },
  {
    title: "ضخ فلاحي بالطاقة الشمسية",
    service: "energie-solaire",
    image: "/images/realisations/projet-8.jpg",
  },
  { title: "إنارة خارجية LED", service: "electricite", image: "/images/realisations/projet-9.jpg" },
];

/* -------------------------------------------------------------------------- */
/*  Chiffres clés                                                             */
/* -------------------------------------------------------------------------- */

/** TODO: remplacer par les vrais chiffres de l'entreprise. */
export const stats = [
  { value: 350, suffix: "+", label: "مشروع منجز" },
  { value: 300, suffix: "+", label: "عميل راضٍ" },
  { value: 10, suffix: "+", label: "سنوات من الخبرة" },
  { value: 7, suffix: "", label: "تخصصات" },
];

/* -------------------------------------------------------------------------- */
/*  Témoignages                                                               */
/* -------------------------------------------------------------------------- */

export const testimonialsSection = {
  eyebrow: "آراء عملائنا",
  title: "عملاء وثقوا بنا",
};

/**
 * TODO: témoignages FICTIFS servant d'exemple.
 * À remplacer par de vrais avis clients (avec leur accord) avant la mise en ligne.
 */
export const testimonials = [
  {
    name: "عميل 1 (مثال)",
    role: "زبون خاص",
    text: "تم تركيب المكيف بسرعة وبشكل نظيف. فريق منضبط ويقدم نصائح مفيدة.",
    rating: 5,
  },
  {
    name: "عميل 2 (مثال)",
    role: "مسير محل تجاري",
    text: "تم تركيب نظام كاميرات في متجري، وأصبحت أراقب كل شيء من هاتفي. راضٍ جداً.",
    rating: 5,
  },
  {
    name: "عميل 3 (مثال)",
    role: "مالك فيلا",
    text: "ألواح شمسية وصيانة المسبح: مزود خدمة واحد وجاد لكل شيء. أنصح به.",
    rating: 5,
  },
];

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

export const contactSection = {
  eyebrow: "اتصل بنا",
  title: "اطلبوا عرض سعر مجاني",
  subtitle:
    "املؤوا الاستمارة وسيصلنا طلبكم مباشرة على واتساب. يمكنكم أيضاً الاتصال بنا هاتفياً أو مراسلتنا عبر Gmail.",
  form: {
    name: "الاسم الكامل",
    namePlaceholder: "اسمكم",
    phone: "رقم الهاتف",
    phonePlaceholder: "+212 6 00 00 00 00",
    email: "البريد الإلكتروني (اختياري)",
    emailShort: "البريد الإلكتروني",
    emailPlaceholder: "example@gmail.com",
    service: "الخدمة المطلوبة",
    servicePlaceholder: "اختاروا خدمة",
    message: "الرسالة",
    messagePlaceholder: "صفوا حاجتكم (نوع الأشغال، المكان، الآجال…)",
    submit: "إرسال عبر واتساب",
    success: "تم فتح واتساب مع رسالتكم، لم يتبق سوى الضغط على زر الإرسال.",
    errors: {
      name: "المرجو إدخال اسمكم.",
      phone: "المرجو إدخال رقم هاتف صحيح (مثال: ‎+212 6 12 34 56 78).",
      email: "البريد الإلكتروني غير صحيح.",
      service: "المرجو اختيار خدمة.",
      message: "يجب أن تحتوي رسالتكم على 10 أحرف على الأقل.",
    },
    whatsappIntro: "السلام عليكم DK Technologies، أرغب في الحصول على عرض سعر.",
  },
  cards: {
    phone: "الهاتف",
    email: "البريد الإلكتروني (Gmail)",
    whatsapp: "واتساب",
    whatsappText: "راسلونا",
    location: "الموقع",
    hours: "أوقات العمل",
  },
  mapTitle: "موقع DK Technologies على خرائط Google",
};

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export const footer = {
  description:
    "شركة مغربية للأشغال التقنية: كهرباء، ترصيص، مراقبة بالفيديو، تكييف، مسابح، شبكات وطاقة شمسية.",
  servicesTitle: "خدماتنا",
  contactTitle: "اتصل بنا",
  linksTitle: "روابط سريعة",
  rights: "جميع الحقوق محفوظة.",
};

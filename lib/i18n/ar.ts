import type { Dictionary } from "./types";

/** Textes du site en ARABE (langue par défaut, RTL). */
export const ar: Dictionary = {
  meta: { htmlLang: "ar", dir: "rtl", ogLocale: "ar_MA" },

  company: {
    manager: "محمد الدكالي",
    managerTitle: "المدير العام",
    country: "المغرب",
    city: "المدينة", // TODO: ville réelle, ex. "الدار البيضاء"
    location: "المدينة، المغرب",
    hours: "الإثنين – السبت: 8:30 – 19:00",
    tagline: "حلولكم التقنية من الألف إلى الياء",
    shortDescription:
      "كهرباء، ترصيص، كاميرات المراقبة، تكييف الهواء، المسابح، الشبكات المعلوماتية والطاقة الشمسية: شركة واحدة لجميع أشغالكم التقنية بالمغرب.",
  },

  whatsapp: {
    default: "السلام عليكم DK Technologies، أرغب في الحصول على عرض سعر.",
    service: (t) => `السلام عليكم DK Technologies، أرغب في الحصول على عرض سعر لخدمة: ${t}.`,
  },

  seo: {
    title: "DK Technologies | كهرباء، ترصيص، تكييف وطاقة شمسية بالمغرب",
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
      "DK Technologies",
    ],
    serviceTitleSuffix: "بالمغرب",
    serviceDescriptionSuffix: "عرض سعر مجاني مع DK Technologies.",
  },

  navLinks: [
    { label: "الرئيسية", hash: "#accueil" },
    { label: "خدماتنا", hash: "#services" },
    { label: "من نحن", hash: "#a-propos" },
    { label: "إنجازاتنا", hash: "#realisations" },
    { label: "اتصل بنا", hash: "#contact" },
  ],

  ui: {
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
    language: "اللغة",
    quoteOpen: "«",
    quoteClose: "»",
    rating: (n) => `التقييم: ${n} من 5`,
    notFoundTitle: "الصفحة غير موجودة",
    notFoundText: "الصفحة التي تبحثون عنها غير موجودة أو تم نقلها.",
  },

  hero: {
    eyebrow: "شركة متعددة الخدمات بالمغرب",
    title: "حلولكم التقنية من الألف إلى الياء",
    subtitle:
      "كهرباء، ترصيص، كاميرات المراقبة، تكييف الهواء، المسابح، الشبكات المعلوماتية والطاقة الشمسية: مخاطب واحد لجميع مشاريعكم: شركات، فيلات، شقق وشقق مفروشة، محلات وفنادق.",
    badges: [
      { icon: "Clock", label: "تدخل سريع" },
      { icon: "BadgeCheck", label: "عرض سعر مجاني" },
      { icon: "ShieldCheck", label: "عمل مضمون" },
    ],
  },

  servicesSection: {
    eyebrow: "خدماتنا",
    title: "7 تخصصات، فريق واحد",
    subtitle: "تقنيون مؤهلون للتركيب والصيانة وإصلاح أعطال تجهيزاتكم.",
  },

  services: [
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
      short:
        "ألواح كهروضوئية، ضخ بالطاقة الشمسية وسخانات ماء شمسية لتخفيض فواتيركم بشكل دائم.",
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
  ],

  about: {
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
    clientsTitle: "نعمل مع",
    clients: [
      { icon: "Building2", label: "الشركات والمكاتب" },
      { icon: "House", label: "الفيلات" },
      { icon: "Building2", label: "الشقق" },
      { icon: "BedDouble", label: "الشقق المفروشة" },
      { icon: "Store", label: "المحلات والمطاعم" },
      { icon: "Hotel", label: "الفنادق والرياضات" },
      { icon: "Tractor", label: "الضيعات الفلاحية" },
    ],
  },

  processSection: {
    eyebrow: "طريقة عملنا",
    title: "خطوات بسيطة وواضحة",
    steps: [
      { icon: "Phone", title: "التواصل", text: "اتصلوا بنا أو راسلونا عبر واتساب لوصف حاجتكم." },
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
  },

  projectsSection: {
    eyebrow: "إنجازاتنا",
    title: "بعض من أوراشنا",
    subtitle: "اكتشفوا لمحة عن المنشآت التي أنجزتها فرقنا.",
    all: "الكل",
  },

  /** TODO: remplacer les images dans /public/images/realisations/ par de vraies photos de chantiers. */
  projects: [
    { title: "تركيب إنارة داخلية", service: "electricite", image: "/images/realisations/chantier-1.jpg" },
    { title: "تركيب ألواح شمسية", service: "energie-solaire", image: "/images/realisations/chantier-2.jpg" },
    { title: "مراقبة بالفيديو لمحل تجاري", service: "cameras-surveillance", image: "/images/realisations/chantier-3.jpg" },
    { title: "تكييف مكاتب", service: "climatisation", image: "/images/realisations/chantier-4.jpg" },
    { title: "صيانة مسبح", service: "piscine", image: "/images/realisations/chantier-5.jpg" },
    { title: "خزانة توزيع معلوماتية", service: "reseau-informatique", image: "/images/realisations/chantier-6.jpg" },
    { title: "تجديد حمام", service: "plomberie", image: "/images/realisations/chantier-7.jpg" },
    { title: "ضخ فلاحي بالطاقة الشمسية", service: "energie-solaire", image: "/images/realisations/chantier-8.jpg" },
    { title: "إنارة خارجية LED", service: "electricite", image: "/images/realisations/chantier-9.jpg" },
  ],

  /** TODO: remplacer par les vrais chiffres de l'entreprise. */
  stats: [
    { value: 350, suffix: "+", label: "مشروع منجز" },
    { value: 300, suffix: "+", label: "عميل راضٍ" },
    { value: 10, suffix: "+", label: "سنوات من الخبرة" },
    { value: 7, suffix: "", label: "تخصصات" },
  ],

  testimonialsSection: { eyebrow: "آراء عملائنا", title: "عملاء وثقوا بنا" },

  /** TODO: témoignages FICTIFS servant d'exemple, à remplacer par de vrais avis clients. */
  testimonials: [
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
  ],

  contactSection: {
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
  },

  footer: {
    description:
      "شركة مغربية للأشغال التقنية: كهرباء، ترصيص، مراقبة بالفيديو، تكييف، مسابح، شبكات وطاقة شمسية.",
    servicesTitle: "خدماتنا",
    contactTitle: "اتصل بنا",
    linksTitle: "روابط سريعة",
    rights: "جميع الحقوق محفوظة.",
  },
};

import type { Locale } from "./types";

export type BudgetOption = "under20" | "20to50" | "50to100" | "over100";
export type ServiceOption =
  | "buildProject"
  | "equipStore"
  | "priceQuote"
  | "generalConsult";

export interface Translations {
  meta: { title: string; description: string };
  nav: {
    about: string;
    services: string;
    whyChoose: string;
    beforeAfter: string;
    howWeWork: string;
    audience: string;
    faq: string;
    contact: string;
    cta: string;
  };
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    note: string;
    ctaWhatsApp: string;
    ctaQuote: string;
  };
  about: {
    title: string;
    text: string;
    stats: { value: string; label: string }[];
  };
  services: {
    title: string;
    service1: { title: string; points: string[] };
    service2: { title: string; points: string[] };
    notice: string;
  };
  whyChoose: {
    title: string;
    cards: { title: string; text: string }[];
  };
  beforeAfter: {
    title: string;
    before: { label: string; items: string[] };
    after: { label: string; items: string[] };
  };
  categories: {
    title: string;
    note: string;
    items: string[];
  };
  howWeWork: {
    title: string;
    steps: { num: string; title: string; text: string }[];
  };
  audience: {
    title: string;
    cards: { title: string; text: string }[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    text: string;
    name: string;
    phone: string;
    budget: string;
    budgetOptions: Record<BudgetOption, string>;
    service: string;
    serviceOptions: Record<ServiceOption, string>;
    submit: string;
    placeholders: { name: string; phone: string };
  };
  footer: {
    tagline: string;
    rights: string;
    sections: string;
    madeBy: string;
    developerName: string;
  };
  whatsapp: {
    defaultMessage: string;
    formIntro: string;
    formName: string;
    formPhone: string;
    formBudget: string;
    formService: string;
  };
  accessibility: {
    openLabel: string;
    closeLabel: string;
    title: string;
    increaseText: string;
    decreaseText: string;
    highContrast: string;
    lightContrast: string;
    stopMotion: string;
    highlightLinks: string;
    readableFont: string;
    textSpacing: string;
    largeCursor: string;
    hideImages: string;
    buttonFocus: string;
    reset: string;
  };
}

const ar: Translations = {
  meta: {
    title: "المستورد+ | بناء مشاريع وتجهيز محلات بسعر المستورد",
    description:
      "المستورد+ يساعدك تبني مشروعك من الصفر أو تجهّز محلك ببضاعة ومعدات بسعر نهائي واصل. تواصل معنا عبر واتساب.",
  },
  nav: {
    about: "من نحن",
    services: "خدماتنا",
    whyChoose: "لماذا نحن",
    beforeAfter: "قبل وبعد",
    howWeWork: "كيف نشتغل",
    audience: "لمن الخدمة",
    faq: "أسئلة شائعة",
    contact: "تواصل معنا",
    cta: "تواصل معنا",
  },
  hero: {
    title: "بدك تبدأ صح؟",
    titleHighlight: "المستورد+ بجهّزلك الطريق",
    subtitle:
      "بنساعدك تبني مشروعك من الصفر، أو تجهّز محلك/مصلحتك ببضاعة ومعدات بسعر المستورد — بسعر نهائي واصل.",
    note: "خطتك، منتجاتك، وأسعارك بشكل واضح قبل ما تبدأ.",
    ctaWhatsApp: "ابدأ عبر واتساب",
    ctaQuote: "احصل على عرض سعر",
  },
  about: {
    title: "من نحن؟",
    text: "المستورد+ يساعدك تختار صح وتبدأ صح. سواء عندك فكرة وبدك تحولها لمشروع، أو عندك محل/مصلحة وبدك تشتري بضاعة ومعدات بسعر أفضل، بنرتب لك الصورة، بنفحص الخيارات، وبنقدملك خطة أو عرض سعر واضح بدون لف ودوران.",
    stats: [
      { value: "+72", label: "مصدر عالمي" },
      { value: "+50", label: "مشروع ناجح" },
      { value: "+100", label: "عميل راضي" },
      { value: "+7", label: "سنوات خبرة" },
    ],
  },
  services: {
    title: "خدماتنا المميزة",
    service1: {
      title: "بناء مشروع من الصفر",
      points: [
        "فهم فكرتك وميزانيتك",
        "اقتراح منتجات أو مجالات مناسبة",
        "دراسة سوق وأسعار منافسة",
        "حساب تكاليف وتسعير",
        "تحديد الجمهور المستهدف",
        "خطة بداية وتسويق واضحة",
      ],
    },
    service2: {
      title: "تجهيز مصالح / محلات / تجار",
      points: [
        "بضاعة ومعدات بسعر المستورد",
        "سعر نهائي واصل شامل كل شيء",
        "مناسب للمحلات اللي بدها تزيد هامش الربح",
        "تقليل الوسطاء والتعقيدات",
        "عرض سعر واضح حسب الكمية والتوفر",
      ],
    },
    notice:
      'نحن لا نعمل "استيراد عنك" كخدمة منفصلة، بل نقدم لك عرض سعر نهائي واصل حسب المنتج، الكمية، والتوفر.',
  },
  whyChoose: {
    title: "لماذا تختار المستورد+؟",
    cards: [
      {
        title: "سعر نهائي واضح",
        text: "تعرف التكلفة قبل ما تبدأ، بدون مفاجآت.",
      },
      {
        title: "بدون وسطاء وتعقيدات",
        text: "نختصر عليك الطريق ونرتب لك الخيارات المناسبة.",
      },
      {
        title: "من الفكرة للبداية",
        text: "نرافقك من اختيار الفكرة حتى أول خطوة عملية.",
      },
      {
        title: "مناسب لميزانيتك",
        text: "نبحث عن حلول تناسب رأس المال المتوفر عندك.",
      },
    ],
  },
  beforeAfter: {
    title: "قبل المستورد+ وبعد المستورد+",
    before: {
      label: "قبل المستورد+",
      items: [
        "فكرة غير واضحة",
        "أسعار ومصادر مشتتة",
        "خوف من المخاطرة",
        "بدون خطة بداية",
      ],
    },
    after: {
      label: "بعد المستورد+",
      items: [
        "اتجاه واضح",
        "منتجات أو معدات مناسبة",
        "سعر نهائي واصل",
        "خطوات عملية للانطلاق",
      ],
    },
  },
  categories: {
    title: "مجالات نخدمها",
    note: "حتى لو ما عندك فكرة واضحة، بنساعدك تختار اتجاه مناسب لميزانيتك والسوق.",
    items: [
      "الملابس",
      "البناء",
      "السيارات",
      "التجميل",
      "المجال الطبي",
      "المجال الرياضي",
      "الترفيه",
      "مشاريع تجارية متنوعة",
    ],
  },
  howWeWork: {
    title: "كيف نشتغل؟",
    steps: [
      {
        num: "01",
        title: "تواصل أولي",
        text: "تتواصل معنا على واتساب وتحكيلنا عن فكرتك أو احتياجك.",
      },
      {
        num: "02",
        title: "فهم الميزانية والاحتياج",
        text: "نفهم وضعك، ميزانيتك، وأهدافك بشكل دقيق.",
      },
      {
        num: "03",
        title: "بحث عن خيارات ومصادر",
        text: "نفحص السوق والمصادر ونقارن الخيارات المناسبة.",
      },
      {
        num: "04",
        title: "تجهيز خطة أو عرض سعر",
        text: "توصلك خطة عملية أو عرض سعر نهائي واصل واضح.",
      },
      {
        num: "05",
        title: "بداية تنفيذ واضحة",
        text: "تبدأ بخطوات محددة بدون لبس أو مفاجآت.",
      },
    ],
  },
  audience: {
    title: "لمن الخدمة؟",
    cards: [
      {
        title: "مختار ومعه رأس مال",
        text: "عندك ميزانية تقريبية وبدك حد يوجهك ويبني لك مشروع من الصفر.",
      },
      {
        title: "صاحب محل/مصلحة بده يشتري أوفر",
        text: "عندك مصلحة وبدك بضاعة أو معدات بسعر المستورد بدون وسطاء.",
      },
      {
        title: "تاجر بده مورد ثابت بسعر أفضل",
        text: "بدك مورد موثوق يوفرلك بضاعة بشكل مستمر وبأسعار تنافسية.",
      },
    ],
  },
  faq: {
    title: "أسئلة شائعة",
    items: [
      {
        question: "لازم تكون عندي فكرة؟",
        answer:
          "لا، ممكن تبدأ بدون فكرة. بنفهم ميزانيتك واهتماماتك وبنقترح عليك اتجاهات مناسبة.",
      },
      {
        question: "بتعملوا الاستيراد عني؟",
        answer:
          "نحن لا نقدم خدمة استيراد منفصلة، بل نقدم عرض سعر نهائي واصل حسب المنتج والكمية والتوفر.",
      },
      {
        question: "قديش الوقت حتى أبلّش؟",
        answer:
          "حسب نوع الطلب والمنتج، لكن بعد التواصل وجمع التفاصيل بنقدر نعطيك صورة أوضح وخطوات عملية.",
      },
      {
        question: "هل في التزام؟",
        answer:
          "لا يوجد أي التزام قبل توضيح التفاصيل والاتفاق على الخدمة المناسبة.",
      },
    ],
  },
  contact: {
    title: "جاهز تبدأ؟",
    subtitle: "تواصل معنا الآن",
    text: "عبّي النموذج وسنجهّز لك رسالة واتساب مباشرة، أو راسلنا الآن.",
    name: "الاسم",
    phone: "رقم الهاتف",
    budget: "الميزانية التقريبية",
    budgetOptions: {
      under20: "أقل من 20 ألف",
      "20to50": "20 - 50 ألف",
      "50to100": "50 - 100 ألف",
      over100: "أكثر من 100 ألف",
    },
    service: "نوع الخدمة",
    serviceOptions: {
      buildProject: "بناء مشروع",
      equipStore: "تجهيز محل/مصلحة",
      priceQuote: "عرض سعر لبضاعة/معدات",
      generalConsult: "استشارة عامة",
    },
    submit: "أرسل طلبك الآن",
    placeholders: { name: "اسمك الكامل", phone: "05X-XXX-XXXX" },
  },
  footer: {
    tagline: "نبني لك الطريق من الفكرة حتى البداية.",
    rights: "جميع الحقوق محفوظة © المستورد+",
    sections: "أقسام الموقع",
    madeBy: "تصميم وتطوير",
    developerName: "Dema Digital Solutions",
  },
  whatsapp: {
    defaultMessage: "مرحبا، بدي أستفسر عن خدمات المستورد+",
    formIntro: "مرحبا، بدي أستفسر عن خدمات المستورد+",
    formName: "الاسم",
    formPhone: "رقم الهاتف",
    formBudget: "الميزانية التقريبية",
    formService: "نوع الخدمة",
  },
  accessibility: {
    openLabel: "فتح أدوات الوصول",
    closeLabel: "إغلاق أدوات الوصول",
    title: "أدوات الوصول",
    increaseText: "تكبير النص",
    decreaseText: "تصغير النص",
    highContrast: "تباين عالي",
    lightContrast: "تباين فاتح",
    stopMotion: "إيقاف الحركة",
    highlightLinks: "إبراز الروابط",
    readableFont: "خط قابل للقراءة",
    textSpacing: "زيادة تباعد النصوص",
    largeCursor: "مؤشر كبير",
    hideImages: "إخفاء الصور",
    buttonFocus: "تحسين تركيز الأزرار",
    reset: "إعادة ضبط",
  },
};

const he: Translations = {
  meta: {
    title: "המספק+ | בניית פרויקטים והציוד חנויות במחיר יבואן",
    description:
      "המספק+ עוזר לך לבנות פרויקט מאפס או לצייד את העסק שלך בסחורה וציוד במחיר סופי כולל. צור קשר בוואטסאפ.",
  },
  nav: {
    about: "מי אנחנו",
    services: "השירותים שלנו",
    whyChoose: "למה אנחנו",
    beforeAfter: "לפני ואחרי",
    howWeWork: "איך אנחנו עובדים",
    audience: "למי השירות",
    faq: "שאלות נפוצות",
    contact: "צור קשר",
    cta: "צור קשר",
  },
  hero: {
    title: "רוצה להתחיל נכון?",
    titleHighlight: "המספק+ מכין לך את הדרך",
    subtitle:
      "אנחנו עוזרים לך לבנות פרויקט מאפס, או לצייד את החנות/העסק שלך בסחורה וציוד במחיר יבואן — במחיר סופי כולל.",
    note: "התוכנית, המוצרים והמחירים שלך בצורה ברורה לפני שמתחילים.",
    ctaWhatsApp: "התחל בוואטסאפ",
    ctaQuote: "קבל הצעת מחיר",
  },
  about: {
    title: "מי אנחנו?",
    text: "המספק+ עוזר לך לבחור נכון ולהתחיל נכון. בין אם יש לך רעיון ורוצה להפוך אותו לפרויקט, ובין אם יש לך חנות/עסק ורוצה לקנות סחורה וציוד במחיר טוב יותר — אנחנו מסדרים את התמונה, בודקים אפשרויות, ומציגים תוכנית או הצעת מחיר ברורה בלי סיבובים.",
    stats: [
      { value: "+72", label: "ספקים עולמיים" },
      { value: "+50", label: "פרויקטים מוצלחים" },
      { value: "+100", label: "לקוחות מרוצים" },
      { value: "+7", label: "שנות ניסיון" },
    ],
  },
  services: {
    title: "השירותים המובחרים שלנו",
    service1: {
      title: "בניית פרויקט מאפס",
      points: [
        "הבנת הרעיון והתקציב שלך",
        "הצעת מוצרים או תחומים מתאימים",
        "מחקר שוק ומחירי מתחרים",
        "חישוב עלויות ותמחור",
        "הגדרת קהל יעד",
        "תוכנית התחלה ושיווק ברורה",
      ],
    },
    service2: {
      title: "ציוד עסקים / חנויות / סוחרים",
      points: [
        "סחורה וציוד במחיר יבואן",
        "מחיר סופי כולל הכל",
        "מתאים לחנויות שרוצות להגדיל את שולי הרווח",
        "הפחתת מתווכים וסיבוכים",
        "הצעת מחיר ברורה לפי כמות וזמינות",
      ],
    },
    notice:
      'אנחנו לא עושים "ייבוא בשבילך" כשירות נפרד, אלא מציגים הצעת מחיר סופית כוללת לפי מוצר, כמות וזמינות.',
  },
  whyChoose: {
    title: "למה לבחור במספק+?",
    cards: [
      {
        title: "מחיר סופי ברור",
        text: "יודעים את העלות לפני שמתחילים, בלי הפתעות.",
      },
      {
        title: "בלי מתווכים וסיבוכים",
        text: "מקצרים את הדרך ומסדרים את האפשרויות המתאימות.",
      },
      {
        title: "מרעיון ועד התחלה",
        text: "מלווים אותך מבחיר הרעיון ועד הצעד המעשי הראשון.",
      },
      {
        title: "מתאים לתקציב שלך",
        text: "מחפשים פתרונות שמתאימים להון העצמי שיש לך.",
      },
    ],
  },
  beforeAfter: {
    title: "לפני המספק+ ואחרי המספק+",
    before: {
      label: "לפני המספק+",
      items: [
        "רעיון לא ברור",
        "מחירים ומקורות מפוזרים",
        "פחד מסיכונים",
        "בלי תוכנית התחלה",
      ],
    },
    after: {
      label: "אחרי המספק+",
      items: [
        "כיוון ברור",
        "מוצרים או ציוד מתאימים",
        "מחיר סופי כולל",
        "צעדים מעשיים לצאת לדרך",
      ],
    },
  },
  categories: {
    title: "תחומים שאנחנו משרתים",
    note: "גם אם אין לך רעיון ברור, נעזור לך לבחור כיוון מתאים לתקציב ולשוק.",
    items: [
      "ביגוד",
      "בנייה",
      "רכב",
      "יופי",
      "תחום רפואי",
      "תחום ספורט",
      "בידור",
      "פרויקטים מסחריים מגוונים",
    ],
  },
  howWeWork: {
    title: "איך אנחנו עובדים?",
    steps: [
      {
        num: "01",
        title: "יצירת קשר ראשונית",
        text: "יוצרים איתנו קשר בוואטסאפ ומספרים על הרעיון או הצורך.",
      },
      {
        num: "02",
        title: "הבנת תקציב וצורך",
        text: "מבינים את המצב, התקציב והמטרות שלך בדיוק.",
      },
      {
        num: "03",
        title: "מחקר אפשרויות ומקורות",
        text: "בודקים שוק, מקורות ומשווים אפשרויות מתאימות.",
      },
      {
        num: "04",
        title: "הכנת תוכנית או הצעת מחיר",
        text: "מקבלים תוכנית מעשית או הצעת מחיר סופית כוללת וברורה.",
      },
      {
        num: "05",
        title: "התחלת ביצוע ברורה",
        text: "מתחילים בצעדים מוגדרים בלי בלבול או הפתעות.",
      },
    ],
  },
  audience: {
    title: "למי השירות?",
    cards: [
      {
        title: "יזם עם הון עצמי",
        text: "יש לך תקציב משוער ואתה צריך מישהו שינחה אותך ויבנה פרויקט מאפס.",
      },
      {
        title: "בעל חנות/עסק שרוצה לקנות זול יותר",
        text: "יש לך עסק ואתה רוצה סחורה או ציוד במחיר יבואן בלי מתווכים.",
      },
      {
        title: "סוחר שרוצה ספק קבוע במחיר טוב",
        text: "אתה צריך ספק אמין שיספק סחורה באופן שוטף ובמחירים תחרותיים.",
      },
    ],
  },
  faq: {
    title: "שאלות נפוצות",
    items: [
      {
        question: "חייב שיהיה לי רעיון?",
        answer:
          "לא, אפשר להתחיל בלי רעיון. נבין את התקציב והתחומים שלך ונציע כיוונים מתאימים.",
      },
      {
        question: "אתם עושים ייבוא בשבילי?",
        answer:
          "אנחנו לא מציעים שירות ייבוא נפרד, אלא הצעת מחיר סופית כוללת לפי מוצר, כמות וזמינות.",
      },
      {
        question: "כמה זמן עד שמתחילים?",
        answer:
          "תלוי בסוג הבקשה ובמוצר, אבל אחרי יצירת קשר ואיסוף פרטים נוכל לתת תמונה ברורה יותר וצעדים מעשיים.",
      },
      {
        question: "יש התחייבות?",
        answer:
          "אין שום התחייבות לפני הבהרת הפרטים והסכמה על השירות המתאים.",
      },
    ],
  },
  contact: {
    title: "מוכן להתחיל?",
    subtitle: "צור קשר עכשיו",
    text: "מלא את הטופס ונכין לך הודעת וואטסאפ ישירה, או פנה אלינו עכשיו.",
    name: "שם",
    phone: "מספר טלפון",
    budget: "תקציב משוער",
    budgetOptions: {
      under20: "פחות מ-20 אלף",
      "20to50": "20 - 50 אלף",
      "50to100": "50 - 100 אלף",
      over100: "יותר מ-100 אלף",
    },
    service: "סוג השירות",
    serviceOptions: {
      buildProject: "בניית פרויקט",
      equipStore: "ציוד חנות/עסק",
      priceQuote: "הצעת מחיר לסחורה/ציוד",
      generalConsult: "ייעוץ כללי",
    },
    submit: "שלח את הבקשה עכשיו",
    placeholders: { name: "השם המלא שלך", phone: "05X-XXX-XXXX" },
  },
  footer: {
    tagline: "בונים לך את הדרך מהרעיון ועד ההתחלה.",
    rights: "כל הזכויות שמורות © המספק+",
    sections: "אזורי האתר",
    madeBy: "עיצוב ופיתוח",
    developerName: "Dema Digital Solutions",
  },
  whatsapp: {
    defaultMessage: "שלום, אני מעוניין לברר על שירותי המספק+",
    formIntro: "שלום, אני מעוניין לברר על שירותי המספק+",
    formName: "שם",
    formPhone: "מספר טלפון",
    formBudget: "תקציב משוער",
    formService: "סוג השירות",
  },
  accessibility: {
    openLabel: "פתיחת כלי נגישות",
    closeLabel: "סגירת כלי נגישות",
    title: "כלי נגישות",
    increaseText: "הגדלת טקסט",
    decreaseText: "הקטנת טקסט",
    highContrast: "ניגודיות גבוהה",
    lightContrast: "ניגודיות בהירה",
    stopMotion: "עצירת תנועה",
    highlightLinks: "הדגשת קישורים",
    readableFont: "גופן קריא",
    textSpacing: "הגדלת ריווח טקסט",
    largeCursor: "סמן גדול",
    hideImages: "הסתרת תמונות",
    buttonFocus: "שיפור פוקוס בכפתורים",
    reset: "איפוס",
  },
};

const en: Translations = {
  meta: {
    title: "Al-Mustawred+ | Build Projects & Equip Stores at Importer Prices",
    description:
      "Al-Mustawred+ helps you build a project from scratch or equip your business with goods and equipment at a final all-in price. Contact us on WhatsApp.",
  },
  nav: {
    about: "About Us",
    services: "Services",
    whyChoose: "Why Us",
    beforeAfter: "Before & After",
    howWeWork: "How We Work",
    audience: "Who It's For",
    faq: "FAQ",
    contact: "Contact",
    cta: "Contact Us",
  },
  hero: {
    title: "Ready to start right?",
    titleHighlight: "Al-Mustawred+ paves your way",
    subtitle:
      "We help you build your project from scratch, or equip your store/business with goods and equipment at importer prices — one final all-in price.",
    note: "Your plan, products, and prices — clear before you begin.",
    ctaWhatsApp: "Start on WhatsApp",
    ctaQuote: "Get a Price Quote",
  },
  about: {
    title: "Who Are We?",
    text: "Al-Mustawred+ helps you choose right and start right. Whether you have an idea you want to turn into a project, or a store/business looking to buy goods and equipment at better prices — we organize the picture, review options, and deliver a clear plan or price quote without runaround.",
    stats: [
      { value: "+72", label: "Global Suppliers" },
      { value: "+50", label: "Successful Projects" },
      { value: "+100", label: "Happy Clients" },
      { value: "+7", label: "Years of Experience" },
    ],
  },
  services: {
    title: "Our Premium Services",
    service1: {
      title: "Build a Project from Scratch",
      points: [
        "Understanding your idea and budget",
        "Suggesting suitable products or fields",
        "Market and competitor price research",
        "Cost calculation and pricing",
        "Defining your target audience",
        "Clear launch and marketing plan",
      ],
    },
    service2: {
      title: "Equip Businesses / Stores / Traders",
      points: [
        "Goods and equipment at importer prices",
        "Final all-in price covering everything",
        "Ideal for stores looking to increase profit margins",
        "Fewer middlemen and complications",
        "Clear quote based on quantity and availability",
      ],
    },
    notice:
      'We do not offer separate "import for you" services — we provide a final all-in price quote based on product, quantity, and availability.',
  },
  whyChoose: {
    title: "Why Choose Al-Mustawred+?",
    cards: [
      {
        title: "Clear Final Price",
        text: "Know the cost before you start — no surprises.",
      },
      {
        title: "No Middlemen or Hassle",
        text: "We shorten the path and organize the right options for you.",
      },
      {
        title: "From Idea to Launch",
        text: "We guide you from choosing an idea to your first practical step.",
      },
      {
        title: "Fits Your Budget",
        text: "We look for solutions that match the capital you have available.",
      },
    ],
  },
  beforeAfter: {
    title: "Before Al-Mustawred+ & After",
    before: {
      label: "Before Al-Mustawred+",
      items: [
        "Unclear idea",
        "Scattered prices and sources",
        "Fear of risk",
        "No launch plan",
      ],
    },
    after: {
      label: "After Al-Mustawred+",
      items: [
        "Clear direction",
        "Suitable products or equipment",
        "Final all-in price",
        "Practical steps to get started",
      ],
    },
  },
  categories: {
    title: "Industries We Serve",
    note: "Even without a clear idea, we'll help you choose a direction that fits your budget and market.",
    items: [
      "Clothing",
      "Construction",
      "Automotive",
      "Beauty",
      "Medical",
      "Sports",
      "Entertainment",
      "Diverse Commercial Projects",
    ],
  },
  howWeWork: {
    title: "How Do We Work?",
    steps: [
      {
        num: "01",
        title: "Initial Contact",
        text: "Reach out on WhatsApp and tell us about your idea or needs.",
      },
      {
        num: "02",
        title: "Understand Budget & Needs",
        text: "We understand your situation, budget, and goals in detail.",
      },
      {
        num: "03",
        title: "Research Options & Sources",
        text: "We review the market, suppliers, and compare suitable options.",
      },
      {
        num: "04",
        title: "Prepare Plan or Quote",
        text: "You receive a practical plan or a clear final all-in price quote.",
      },
      {
        num: "05",
        title: "Clear Launch Steps",
        text: "You start with defined steps — no confusion or surprises.",
      },
    ],
  },
  audience: {
    title: "Who Is This For?",
    cards: [
      {
        title: "Entrepreneur with capital",
        text: "You have an approximate budget and need someone to guide you and build a project from scratch.",
      },
      {
        title: "Store/business owner seeking better prices",
        text: "You have a business and want goods or equipment at importer prices without middlemen.",
      },
      {
        title: "Trader seeking a reliable supplier",
        text: "You need a trusted supplier who provides goods consistently at competitive prices.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Do I need to have an idea?",
        answer:
          "No, you can start without one. We'll understand your budget and interests and suggest suitable directions.",
      },
      {
        question: "Do you import on my behalf?",
        answer:
          "We don't offer a separate import service — we provide a final all-in price quote based on product, quantity, and availability.",
      },
      {
        question: "How long until I can start?",
        answer:
          "It depends on the request type and product, but after contact and gathering details we can give you a clearer picture and practical steps.",
      },
      {
        question: "Is there any commitment?",
        answer:
          "There is no commitment before clarifying details and agreeing on the right service.",
      },
    ],
  },
  contact: {
    title: "Ready to Start?",
    subtitle: "Contact Us Now",
    text: "Fill out the form and we'll prepare a WhatsApp message for you, or message us directly.",
    name: "Name",
    phone: "Phone Number",
    budget: "Approximate Budget",
    budgetOptions: {
      under20: "Under 20K",
      "20to50": "20 - 50K",
      "50to100": "50 - 100K",
      over100: "Over 100K",
    },
    service: "Service Type",
    serviceOptions: {
      buildProject: "Build a Project",
      equipStore: "Equip Store/Business",
      priceQuote: "Goods/Equipment Quote",
      generalConsult: "General Consultation",
    },
    submit: "Send Your Request Now",
    placeholders: { name: "Your full name", phone: "05X-XXX-XXXX" },
  },
  footer: {
    tagline: "We build your path from idea to launch.",
    rights: "All rights reserved © Al-Mustawred+",
    sections: "Site Sections",
    madeBy: "Designed & developed by",
    developerName: "Dema Digital Solutions",
  },
  whatsapp: {
    defaultMessage:
      "Hello, I'd like to inquire about Al-Mustawred+ services",
    formIntro: "Hello, I'd like to inquire about Al-Mustawred+ services",
    formName: "Name",
    formPhone: "Phone",
    formBudget: "Approximate Budget",
    formService: "Service Type",
  },
  accessibility: {
    openLabel: "Open accessibility tools",
    closeLabel: "Close accessibility tools",
    title: "Accessibility Tools",
    increaseText: "Increase Text",
    decreaseText: "Decrease Text",
    highContrast: "High Contrast",
    lightContrast: "Light Contrast",
    stopMotion: "Stop Motion",
    highlightLinks: "Highlight Links",
    readableFont: "Readable Font",
    textSpacing: "Increase Text Spacing",
    largeCursor: "Large Cursor",
    hideImages: "Hide Images",
    buttonFocus: "Improve Button Focus",
    reset: "Reset",
  },
};

export const translations: Record<Locale, Translations> = { ar, he, en };

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

export function buildFormWhatsAppMessage(
  locale: Locale,
  data: {
    name: string;
    phone: string;
    budget: BudgetOption;
    service: ServiceOption;
  }
): string {
  const t = getTranslations(locale);
  const lines = [
    t.whatsapp.formIntro,
    `${t.whatsapp.formName}: ${data.name}`,
    `${t.whatsapp.formPhone}: ${data.phone}`,
    `${t.whatsapp.formBudget}: ${t.contact.budgetOptions[data.budget]}`,
    `${t.whatsapp.formService}: ${t.contact.serviceOptions[data.service]}`,
  ];
  return lines.join("\n");
}

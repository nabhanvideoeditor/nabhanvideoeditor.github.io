/* =====================================================================
   ملف محتوى الموقع — SITE
   ---------------------------------------------------------------------
   ده الملف الوحيد اللي محتاج تعدله عشان تغيّر أي حاجة في الموقع:
   النصوص، الأرقام، روابط التواصل، المشاريع، الفيديوهات، الصور.

   طريقة التعديل:
   1) افتح الملف بأي محرر نصوص (Notepad مثلاً) وعدّل القيمة اللي بين
      علامات الاقتباس "..." — ماتغيرش الأقواس أو الفواصل.
   2) احفظ الملف، وافتح index.html في المتصفح.

   أو استخدم صفحة التحكم الجمالية: admin.html (تعدّل منها وتحفظ منها
   ملف content.js جديد بدون ما تلمس الكود بإيدك).

   ملاحظة: أي نص له نسختين ar و en — عدّل الاتنين.
   ===================================================================== */

const SITE = {

  /* ------------------------------------------------------------------
     بيانات أساسية
     ------------------------------------------------------------------ */
  meta: {
    brand: { ar: "نبهان", en: "NABHAN" },
    owner_ar: "نبهان",
    owner_en: "Nabhan",
    real_name: "Mohamad Mostafa",      // الاسم الحقيقي — بيظهر كسطر صغير جنب اسم البراند
    title: { ar: "نبهان | فيديو إيديتور", en: "Nabhan | Video Editor" },
    description: {
      ar: "نبهان — فيديو إيديتور ومصمم موشن جرافيك: ريلز بإيقاع سريع، جرافيك HUD، وهندسة صوتية احترافية.",
      en: "Nabhan — Video Editor & Motion Designer crafting fast-paced short-form reels, custom HUD overlays, and precision sound design."
    },
    defaultLang: "ar",                 // اللغة الافتراضية عند أول زيارة: "ar" أو "en"
    accent: "#DC2626",                 // لون التمييز الأساسي في الموقع
    accentDark: "#991B1B",
    sound: false                        // المؤثرات الصوتية: true تشتغل، false تتطفي
  },

  /* ------------------------------------------------------------------
     عناصر أجواء المونتاج (شريط متحرك + لافتات)
     ------------------------------------------------------------------ */
  montage: {
    marquee: [
      { ar: "ريلز", en: "REELS" },
      { ar: "إعلانات", en: "ADS" },
      { ar: "موشن", en: "MOTION" },
      { ar: "HUD", en: "HUD" },
      { ar: "تلوين", en: "COLOR GRADE" },
      { ar: "صوت", en: "SOUND" }
    ],
    rec: { ar: "REC", en: "REC" },
    scene: { ar: "مشهد", en: "SCENE" },
    take: { ar: "تك", en: "TAKE" },
    roll: { ar: "رول", en: "ROLL" }
  },

  /* ------------------------------------------------------------------
     روابط التنقل في الهيدر
     ------------------------------------------------------------------ */
  nav: {
    work:      { ar: "أعمالي",              en: "Work" },
    services:  { ar: "الخدمات",             en: "Services" },
    pricing:   { ar: "الأسعار",             en: "Pricing" },
    arsenal:   { ar: "الأدوات", en: "Gear" },
    about:     { ar: "نبذة",                en: "About" },
    faq:       { ar: "الأسئلة",          en: "FAQ" },
    contact:   { ar: "تواصل",           en: "Contact" },
    cta:       { ar: "احجز مشروعك",         en: "Book an Edit" }
  },

  /* ------------------------------------------------------------------
     قسم الهيرو (أول شاشة)
     ------------------------------------------------------------------ */
  hero: {
    badge: {
      ar: "متاح لاستقبال المشاريع • مونتاج وموشن جرافيك",
      en: "AVAILABLE FOR PROJECTS • VIDEO EDITING & MOTION"
    },
    title1: {
      ar: "لقطاتك حلوة… ",
      en: "Your footage is already good… "
    },
    highlight: {
      ar: "ناقصها بس شوية دلع",
      en: "it just needs a little flair."
    },
    subtitle: {
      ar: "أنا محمد مصطفى (نبهان) — مونتير ومصمم موشن جرافيك متخصص في فيديوهات الريلز سريعة الإيقاع، جرافيك HUD، والهندسة الصوتية الاحترافية عبر After Effects · Premiere Pro.",
      en: "I’m Mohamad Mostafa (Nabhan) — a Video Editor & Motion Graphics Designer crafting fast-paced short-form Reels, custom HUD/AR overlays, and precision sound design in After Effects & Premiere Pro."
    },
    btn_reel: { ar: "شاهد الشوريل", en: "Watch Showreel" },
    btn_work: { ar: "شوف الأعمال", en: "See the work" },
    anchor: { ar: "ريلز احترافي يبدأ من", en: "Pro Reel starting from" },
    anchor_delivery: { ar: "تسليم خلال 48 ساعة من اكتمال الخامات · جولتا تعديل", en: "48-hour delivery from complete footage · 2 revision rounds" },

    // حقائق بسيطة عن الشغل — أرقام حقيقية بس، من غير مبالغة
    stats: [
      { value: "48h",     suffix: "", en: "Reel delivery from complete footage", ar: "تسليم الريلز من اكتمال الخامات" },
      { value: "9:16",    suffix: "", en: "Vertical-first reels & shorts",     ar: "فيديوهات عمودية للريلز والشورتس" },
      { value: "AE · PR", suffix: "", en: "Premiere · After Effects · CapCut · DaVinci", ar: "أدوات الشغل: Premiere · After Effects · CapCut · DaVinci" }
    ]
  },

  /* ------------------------------------------------------------------
     الشوريل (Showreel) — الفيديو اللي يشتغل لما حد يضغط "شاهد الشوريل"
     ------------------------------------------------------------------
     حط هنا رابط الفيديو بتاعك:
     - فيديو مرفوع عندك: "assets/videos/showreel.mp4"
     - أو رابط يوتيوب مباشر: "https://www.youtube.com/embed/xxxxx?autoplay=1"
       ولو رابط يوتيوب/فايمو: خلي isEmbed = true
     ------------------------------------------------------------------ */
  showreel: {
    // الشوريل متوقف دلوقتي — سيبه فاضي عشان الزرار ميظهرش خالص.
    // لما يبقى فيه شوريل حقيقي بمزيكا وفكرة، حط المسار هنا: "assets/videos/showreel.mp4"
    videoUrl: "",
    poster: "assets/img/showreel-poster.jpg",
    isEmbed: false,
    ratio: "9:16 • 1080p",
    title_ar: "نبهان — الشوريل الرسمي",
    title_en: "Nabhan — Official Showreel"
  },

  /* ------------------------------------------------------------------
     قسم الأعمال (المشاريع)
     ------------------------------------------------------------------ */
  work: {
    eyebrow: { ar: "// أرشيف الأعمال المختارة", en: "// SELECTED ARCHIVE" },
    title:   { ar: "أحدث أعمال المونتاج والموشن", en: "Featured Edits & Motion" },
    filters: {
      all:        { ar: "جميع الأعمال", en: "All Projects" },
      commercial: { ar: "إعلانات تجارية ومنتجات", en: "Commercial / Product Ads" },
      reels:      { ar: "فيديوهات قصيرة / ريلز", en: "Short-Form / Reels" },
      motion:     { ar: "موشن جرافيك · HUD", en: "Motion Graphics & HUD" }
    },
    card_watch: { ar: "معاينة المشروع", en: "Watch Breakdown" },
    note: {
      ar: "أعمال مختارة من مشاريع المونتاج — عدّل المشاريع من صفحة التحكم admin.html أو من ملف content.js",
      en: "A selection of editing projects — edit them from admin.html or content.js"
    },
    emptyNote: {
      ar: "مفيش أعمال مضافة للتصنيف ده لسه.",
      en: "No projects in this category yet."
    },
    showNote: false,

    /* ----------------------------------------------------------------
       كل مشروع = عنصر في القايمة دي.
       لإضافة مشروع: انسخ أي عنصر { ... } والصقه وعدّل بياناته.

       الحقول:
       - id: أي اسم فريد (مهم بس للتمييز الداخلي)
       - category: التصنيف الأساسي، وcategories: كل الفلاتر اللي يظهر فيها المشروع
       - aspectRatio: "9:16" للفيديو العمودي أو "16:9" للأفقي
       - thumb: رابط صورة الغلاف (حط الصورة في assets/img واكتب اسمها)
       - videoUrl: رابط الفيديو (assets/videos/....mp4) أو رابط يوتيوب embed
       - isEmbed: false للفيديو المباشر، true لرابط يوتيوب/فايمو
       - views: نص حر (مشاهدات / نوع المشروع)
       - tools: ليست برامج (النصوص بتظهر كما هي بأي لغة)
       - title/tag/challenge/technique/result: لكل واحد ar و en
       ---------------------------------------------------------------- */
    projects: [
      {
        id: "work-viral",
        category: "reels",
        categories: ["reels", "motion"],
        aspectRatio: "9:16",
        views: "19 sec",
        tools: ["Premiere Pro", "After Effects"],
        thumb: "assets/img/work-viral.jpg",
        videoUrl: "assets/videos/montage-viral.mp4",
        isEmbed: false,
        title: { ar: "ريلز بيزنس — «أقوى أداة تسويق»", en: "Business Reel — “The Most Powerful Tool”" },
        tag: { ar: "ريلز / محتوى بيزنس", en: "Short-Form / Business Content" },
        challenge: {
          ar: "تحويل كلام مباشر للكاميرا إلى ريلز بيزنس يشد المشاهد من أول ثانية ويوصل الفكرة في 19 ثانية.",
          en: "Turn a direct-to-camera talk into a business reel that hooks viewers from the first second and lands the idea in 19 seconds."
        },
        technique: {
          ar: "كابشن إنجليزي متحرك يظهر ببلور، وكلمات مفتاحية خضراء مضيئة، وعداد دولارات متحرك، وعناصر موشن على لحظات التأثير.",
          en: "Animated English captions with blur-in reveals, glowing green keywords, an animated dollar counter, and motion elements on the impact beats."
        },
        result: {
          ar: "ريلز عمودي 9:16 جاهز للنشر على إنستجرام وتيك توك ويوتيوب شورتس.",
          en: "A 9:16 vertical reel ready to publish across Instagram Reels, TikTok and YouTube Shorts."
        }
      },
      {
        id: "work-medical",
        category: "commercial",
        categories: ["commercial"],
        aspectRatio: "9:16",
        views: "32 sec",
        tools: ["Premiere Pro", "DaVinci Resolve"],
        thumb: "assets/img/work-medical.jpg",
        videoUrl: "assets/videos/montage-medical.mp4",
        isEmbed: false,
        title: { ar: "إعلان عيادة أسنان — مونتاج سينمائي", en: "Dental Clinic Promo — Cinematic Cut" },
        tag: { ar: "إعلان / قطاع طبي", en: "Commercial / Healthcare" },
        challenge: {
          ar: "توصيل إحساس الاحتراف والراحة في 32 ثانية، من غير أي نص طويل أو شرح مباشر.",
          en: "Communicate professionalism and calm within 32 seconds — with no long voiceover or direct explanation."
        },
        technique: {
          ar: "إضاءة بلون تييل سينمائي، ولقطات مقربة للتفاصيل، وانتقالات ناعمة، وتلوين متجانس يوحّي بالنظافة والجودة.",
          en: "Cinematic teal lighting, detail-driven close-ups, soft transitions, and a unified grade that reads as clean and premium."
        },
        result: {
          ar: "فيديو عمودي 9:16 جاهز للنشر كإعلان على منصات التواصل.",
          en: "A 9:16 vertical spot, ready to run as a paid social campaign."
        }
      },
      {
        id: "work-phoenix-sport",
        category: "commercial",
        categories: ["commercial"],
        aspectRatio: "9:16",
        views: "19 sec",
        tools: ["Premiere Pro", "After Effects"],
        thumb: "assets/img/work-nike.jpg",
        videoUrl: "assets/videos/montage-nike.mp4",
        isEmbed: false,
        title: { ar: "Phoenix Sport — عرض منتج لطقم رياضي", en: "Phoenix Sport — Tracksuit Product Showcase" },
        tag: { ar: "إعلان منتج / ملابس رياضية", en: "Product Ad / Sportswear" },
        short: { ar: "عرض منتج — Phoenix Sport", en: "Phoenix Sport Product Cut" },
        challenge: {
          ar: "تقديم الطقم الرياضي في فيديو عمودي قصير يبرز المنتج بسرعة ويناسب النشر على منصات التواصل.",
          en: "Present the tracksuit in a short vertical cut that puts the product front and center for social platforms."
        },
        technique: {
          ar: "قصّ إيقاعي سريع ولقطات مركزة على تفاصيل المنتج، مع الحفاظ على هوية رياضية واضحة طوال الفيديو.",
          en: "Fast, rhythm-led cutting and product-focused shots that keep the sportswear identity clear throughout."
        },
        result: {
          ar: "فيديو منتج عمودي 9:16 جاهز للنشر كمحتوى ترويجي للبراند.",
          en: "A 9:16 product video ready to publish as promotional brand content."
        }
      },
      {
        id: "work-reels",
        category: "reels",
        categories: ["reels"],
        aspectRatio: "9:16",
        views: "18 sec",
        tools: ["Premiere Pro", "After Effects"],
        thumb: "assets/img/work-reels.jpg",
        videoUrl: "assets/videos/montage-reels.mp4",
        isEmbed: false,
        title: { ar: "ريلز تعليمي — «في عالم كل ثانية فيه محسوبة»", en: "Educational Reel — “Every Second Counts”" },
        tag: { ar: "ريلز / محتوى تعليمي", en: "Short-Form / Educational" },
        challenge: {
          ar: "تحويل شرح تحليلي إلى ريلز عمودي من 18 ثانية يشدّ المشاهد من أول إطار من غير ما يحس إنه محتوى طويل.",
          en: "Turn an analytical explainer into an 18-second vertical reel that hooks viewers from the first frame without ever feeling rushed."
        },
        technique: {
          ar: "نصوص حركية متدرجة الألوان، وخريطة متحركة خلف المتحدث، وقصّ إيقاعي سريع، ومؤثرات صوتية مدروسة على اللحظات المفتاحية.",
          en: "Kinetic colour-graded captions, a live map layer behind the speaker, tight rhythm cutting, and sound hits placed exactly on the key beats."
        },
        result: {
          ar: "نسخة نهائية بدقة 1080×1920 مهيأة للنشر على إنستجرام وتيك توك ويوتيوب شورتس.",
          en: "A final 1080×1920 cut, ready to publish across Instagram Reels, TikTok and YouTube Shorts."
        }
      },
      {
        id: "work-fashion",
        category: "motion",
        categories: ["motion", "reels"],
        aspectRatio: "9:16",
        views: "31 sec",
        tools: ["Premiere Pro", "After Effects"],
        thumb: "assets/img/work-fashion.jpg",
        videoUrl: "assets/videos/montage-fashion.mp4",
        isEmbed: false,
        title: { ar: "براند ملابس — خلف الكواليس", en: "Fashion Brand — Behind the Scenes" },
        tag: { ar: "موشن · HUD / براند أزياء", en: "Motion · HUD / Fashion Brand" },
        short: { ar: "خلف الكواليس", en: "Behind the Scenes" },
        challenge: {
          ar: "تحويل لقطات خلف الكواليس إلى محتوى يحمل هوية البراند ويشدّ المتابع في أول ثواني.",
          en: "Turn raw behind-the-scenes footage into content that carries the brand’s identity and holds attention from the first seconds."
        },
        technique: {
          ar: "طبقة HUD تحاكي شاشة الكاميرا (REC + بطارية + إطارات تركيز)، وقصّ سريع على الإيقاع، ولقطات مقربة للتفاصيل.",
          en: "A camera-HUD overlay (REC, battery, focus brackets), fast beat-synced cutting, and detail close-ups."
        },
        result: {
          ar: "محتوى عمودي جاهز للنشر على حسابات البراند ويعكس أجواء جلسة التصوير.",
          en: "Vertical content ready for the brand’s channels, capturing the energy of the shoot."
        }
      },
    ]
  },

  /* ------------------------------------------------------------------
     الخدمات
     ------------------------------------------------------------------ */
  services: {
    eyebrow:  { ar: "// الخدمات الاحترافية", en: "// CAPABILITIES" },
    title:    { ar: "حلول ما بعد الإنتاج المتكاملة", en: "Tailored Post-Production" },
    subtitle: {
      ar: "مصممة للمساعدة على الاحتفاظ بالمشاهد، وجذب الانتباه من البداية، وتقديم هوية علامتك التجارية بوضوح.",
      en: "Designed to support viewer retention, earn attention from the opening seconds, and present your brand clearly."
    },
    popular: { ar: "خدمة مميزة", en: "FEATURED SERVICE" },
    cta:     { ar: "ابدأ مشروعك", en: "Start a Project" },
    items: [
      {
        num: "01",
        ratio: "VERTICAL 9:16",
        icon: "bolt",
        popular: false,
        title: { ar: "مونتاج الريلز والفيديوهات القصيرة", en: "Short-Form Retention Reels" },
        desc: {
          ar: "فيديوهات إنستغرام ريلز وتيك توك ويوتيوب شورتس بإيقاع سريع، نصوص حركية، تسريع لقطات (Speed Ramps)، ومؤثرات صوتية متقنة.",
          en: "High-pacing Instagram Reels, TikToks, and YouTube Shorts built with kinetic typography, pattern interrupts, speed-ramps, and layered SFX."
        },
        features: [
          { ar: "تحسين خطاف البداية (First 3-Second Hook)", en: "3-Second Visual Hook Optimization" },
          { ar: "نصوص ديناميكية احترافية ولقطات B-Roll",   en: "Custom Dynamic Captions & B-Roll" },
          { ar: "تسليم خلال 48 ساعة من اكتمال الخامات", en: "48-Hour Turnaround from Complete Footage" }
        ]
      },
      {
        num: "02",
        ratio: "WIDESCREEN 16:9",
        icon: "film",
        popular: false,
        title: { ar: "فيديوهات اليوتيوب الطويلة", en: "YouTube Long-Form" },
        desc: {
          ar: "مونتاج قصصي طويل يجمع بين تحريك الخرائط، حركة الكاميرا ثلاثية الأبعاد، السرد الأرشيفي، والمكساج الصوتي السينمائي.",
          en: "Narrative-driven long-form edits combining map animations, 3D camera moves, archival storytelling, and theatrical sound mixing."
        },
        features: [
          { ar: "بناء إيقاع سردي يحافظ على المشاهد للنهاية", en: "Retention-Focused Story Pacing" },
          { ar: "رسوم توضيحية وخرائط متحركة مخصصة",       en: "Custom Visual Explainers & Map Motion" },
          { ar: "تلوين سينمائي ومعالجة صوتية بمعيار (-14 LUFS)", en: "Color Grading & Mastered Audio (-14 LUFS)" }
        ]
      },
      {
        num: "03",
        ratio: "AFTER EFFECTS",
        icon: "bezier",
        popular: false,
        title: { ar: "الموشن جرافيك وواجهات HUD", en: "Motion Graphics & HUDs" },
        desc: {
          ar: "تصميم وتحريك واجهات UI/HUD، تتبع الحركة (Motion Tracking)، إظهار الشعارات، وفيديوهات إطلاق المنتجات والتطبيقات.",
          en: "Bespoke UI/HUD animations, planar motion tracking, 3D object callouts, logo reveals, and commercial SaaS product promo sequences."
        },
        features: [
          { ar: "تتبع حركة ثلاثي الأبعاد ودمج العناصر البصرية", en: "3D Camera & Planar Tracking Overlays" },
          { ar: "تحريك انسيابي فائق الدقة عبر Graph Editor",   en: "Smooth Graph-Editor Keyframe Curves" },
          { ar: "تسليم ملفات شفافة قابلة لإعادة الاستخدام",    en: "Alpha-Channel Reusable Asset Delivery" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
     الأسعار والباقات — العملة بتتحدد حسب بلد الزائر (geo) في main.js
     الأسعار «يبدأ من» وترتيبها زي ترتيب packages بالظبط:
     [ريلز أساسي، ريلز احترافي، إعلان منتج، باقة شهرية 12 ريلز]
     ------------------------------------------------------------------ */
  pricing: {
    eyebrow:  { ar: "// الأسعار والباقات", en: "// PRICING" },
    title:    { ar: "أسعار واضحة من أول رسالة", en: "Clear Pricing, No Surprises" },
    subtitle: {
      ar: "الأسعار بتظهر بعملة بلدك تلقائيًا. كل باقة سعرها «يبدأ من» حسب صعوبة الشغل ومدة الخامات.",
      en: "Prices show in your local currency automatically. Every package is a starting price, based on scope and raw footage."
    },
    from:     { ar: "يبدأ من", en: "Starting from" },
    popular:  { ar: "الأكثر طلبًا", en: "MOST POPULAR" },
    cta:      { ar: "اطلب عبر واتساب", en: "Order on WhatsApp" },
    terms: {
      ar: "50% مقدم قبل بدء الشغل · مدة التسليم تبدأ بعد استلام الخامات كاملة والاتفاق على الفكرة · السعر النهائي بيتأكد بعد مراجعة الخامات ومدتها",
      en: "50% deposit to start · Turnaround starts once complete footage and brief are received · Final price confirmed after reviewing footage and scope"
    },
    addons: {
      ar: "إضافات اختيارية: تسليم مستعجل +50% · جولة تعديل إضافية بسعر يُتفق عليه قبل التنفيذ · ملفات المشروع المفتوحة +50% · مقاس إضافي أو لغة ترجمة إضافية بسعر منفصل",
      en: "Optional add-ons: rush delivery +50% · extra revision round quoted before work · open project/source files +50% · extra format or caption language quoted separately"
    },
    raises_title: { ar: "إيه اللي ممكن يرفع السعر؟", en: "What can raise the price?" },
    raises: [
      { ar: "خامات أطول من الحد المكتوب في الباقة أو عدد كليبات كبير محتاج فرز طويل", en: "Raw footage beyond the package limit or many clips needing long sorting" },
      { ar: "موشن / HUD معقد أو تتبع حركة صعب أو إعادة بناء مشهد كامل", en: "Complex motion/HUD, difficult tracking, or rebuilding a full scene" },
      { ar: "مقاسات أو لغات كابشن إضافية، أو تسليم مستعجل", en: "Extra formats or caption languages, or rush delivery" }
    ],
    monthly_note: { ar: "يعني {per} {currency} للريلز الواحد بدل {pro} — توفير {save}%", en: "That is {per} {currency} per reel instead of {pro} — save {save}%" },
    form_link: { ar: "أو املأ نموذج المشروع", en: "Or fill the project form" },
    currencies: {
      EGP: { ar: "جنيه", en: "EGP" },
      SAR: { ar: "ريال", en: "SAR" },
      AED: { ar: "درهم", en: "AED" },
      USD: { ar: "دولار", en: "USD" },
      EUR: { ar: "يورو", en: "EUR" }
    },
    /* مناطق التسعير: كل منطقة عملة + 4 أسعار بنفس ترتيب الباقات */
    regions: {
      EG:   { currency: "EGP", prices: [450, 750, 1500, 7500] },   // مصر
      SA:   { currency: "SAR", prices: [120, 220, 450, 1800] },    // السعودية
      AE:   { currency: "AED", prices: [120, 220, 450, 1800] },    // الإمارات
      KWQA: { currency: "USD", prices: [60, 100, 200, 900] },      // الكويت وقطر
      EU:   { currency: "EUR", prices: [40, 75, 150, 700] },       // أوروبا
      ARAB: { currency: "USD", prices: [25, 45, 90, 400] },        // باقي الدول العربية
      INTL: { currency: "USD", prices: [40, 75, 150, 700] }        // أمريكا وبريطانيا والافتراضي
    },
    packages: [
      {
        id: "basic",
        featured: false,
        title: { ar: "ريلز أساسي", en: "Basic Reel" },
        unit:  { ar: "للفيديو حتى 60 ثانية · خامات حتى 15 دقيقة", en: "per video, up to 60s · up to 15 min raw" },
        audience: { ar: "لصناع المحتوى اللي عايزين نشر منتظم بجودة نظيفة من غير تعقيد.", en: "For creators who want consistent, clean posting without overcomplicating it." },
        features: [
          { ar: "هوك واضح من أول 3 ثواني وحذف الفراغات والتكرار", en: "Clear first-3-seconds hook, dead air & repeats removed" },
          { ar: "قص إيقاعي وزوم خفيف يخدم الكلام", en: "Tight pacing cuts with purposeful punch-ins" },
          { ar: "كابشن واضح داخل المنطقة الآمنة بلغة واحدة", en: "Readable captions inside safe zones, one language" },
          { ar: "تنقية صوت وموسيقى متوازنة مع صوتك", en: "Audio cleanup & music balanced under your voice" },
          { ar: "تلوين نظيف يوحد شكل اللقطات", en: "Clean color correction for consistent footage" },
          { ar: "صورة غلاف من الفيديو جاهزة للنشر", en: "Publish-ready cover frame from the video" }
        ],
        meta: [
          { ar: "التسليم: 48 ساعة", en: "48h delivery" },
          { ar: "جولتا تعديل", en: "2 revision rounds" },
          { ar: "9:16 · 1080p", en: "9:16 · 1080p" }
        ]
      },
      {
        id: "pro",
        featured: true,
        title: { ar: "ريلز احترافي", en: "Pro Reel" },
        unit:  { ar: "للفيديو حتى 60 ثانية · خامات حتى 20 دقيقة", en: "per video, up to 60s · up to 20 min raw" },
        audience: { ar: "لصناع المحتوى والبراندات اللي هدفهم المشاهد يكمل ويتفاعل، مش يتفرج ويمشي.", en: "For creators and brands who need viewers to stay, finish, and engage." },
        features: [
          { ar: "كل الأساسي + بناء احتفاظ بالمشاهد لحد آخر ثانية", en: "Everything in Basic + retention-first structure" },
          { ar: "كابشن حركي بهوية بصرية ثابتة لبراندك", en: "Kinetic captions in your brand style" },
          { ar: "موشن جرافيك و HUD يشرح الفكرة بصريًا", en: "Motion graphics & HUD that visualize the idea" },
          { ar: "تتبع حركة ودمج عناصر ولقطات داعمة B-Roll", en: "Motion tracking, overlays & supporting B-roll" },
          { ar: "تصميم صوت ومؤثرات على كل قصّة مهمة", en: "Sound design & SFX on every key cut" },
          { ar: "تلوين سينمائي وصورة غلاف مصممة للضغط عليها", en: "Cinematic grade & click-worthy cover frame" }
        ],
        meta: [
          { ar: "التسليم: 48 ساعة", en: "48h delivery" },
          { ar: "جولتا تعديل", en: "2 revision rounds" },
          { ar: "9:16 · 1080p", en: "9:16 · 1080p" }
        ]
      },
      {
        id: "ad",
        featured: false,
        title: { ar: "إعلان منتج", en: "Product Ad" },
        unit:  { ar: "للفيديو حتى 45 ثانية", en: "per video, up to 45s" },
        audience: { ar: "للبراندات والعيادات والمحلات اللي عايزة إعلان يبيع، مش فيديو حلو وخلاص.", en: "For brands, clinics & stores that need an ad built to sell." },
        features: [
          { ar: "بدايتان مختلفتان للهوك لاختبار الأقوى", en: "Two alternate opening hooks to test" },
          { ar: "تركيز بصري على المنتج والفائدة الأساسية", en: "Product-first visuals focused on the core benefit" },
          { ar: "موشن نصوص وشعار ونهاية بدعوة واضحة للشراء", en: "Motion text, logo & clear call-to-action ending" },
          { ar: "تلوين سينمائي يليق بهوية البراند", en: "Cinematic grade matched to your brand" },
          { ar: "تصميم صوت كامل وموسيقى على إيقاع الإعلان", en: "Full sound design & music cut to the ad rhythm" },
          { ar: "نسخة من غير كابشن للإعلانات الممولة عند الطلب", en: "Clean no-caption version for paid ads on request" }
        ],
        meta: [
          { ar: "التسليم: 3-4 أيام", en: "3–4 day delivery" },
          { ar: "جولتا تعديل", en: "2 revision rounds" },
          { ar: "9:16 + 1:1 · 1080p", en: "9:16 + 1:1 · 1080p" }
        ]
      },
      {
        id: "monthly",
        featured: false,
        title: { ar: "باقة شهرية", en: "Monthly Pack" },
        unit:  { ar: "12 ريلز احترافي شهريًا", en: "12 pro reels / month" },
        audience: { ar: "للي بينشر باستمرار وعايز مونتير ثابت فاهم صوته وشكله من غير شرح كل مرة.", en: "For consistent publishers who want one editor who knows their voice and look." },
        features: [
          { ar: "12 ريلز احترافي بكل مميزات باقة ريلز احترافي", en: "12 pro reels with everything in the Pro Reel package" },
          { ar: "أسلوب بصري وكابشن ثابت يميز حسابك", en: "Locked visual & caption style for your account" },
          { ar: "صور غلاف لكل فيديو جاهزة للنشر", en: "Cover frame for every video" },
          { ar: "أولوية في قائمة الشغل وتسليم منظم", en: "Priority queue & organized delivery" },
          { ar: "مراجعة شهرية: إيه اشتغل وإيه يتظبط", en: "Monthly review: what worked, what to improve" },
          { ar: "تواصل مباشر على واتساب طول الشهر", en: "Direct WhatsApp line all month" }
        ],
        meta: [
          { ar: "كل فيديو: 48 ساعة", en: "48h per video" },
          { ar: "جولتا تعديل لكل فيديو", en: "2 revisions / video" },
          { ar: "9:16 · 1080p", en: "9:16 · 1080p" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
     الأدوات (Arsenal)
     ------------------------------------------------------------------ */
  tools: {
    eyebrow: { ar: "// ترسانة البرامج والأدوات", en: "// POST-PRODUCTION STACK" },
    title:   { ar: "أدوات صناعة المحتوى", en: "The Editing Arsenal" },
    subtitle: {
      ar: "منظومة عمل احترافية مصممة للسرعة، دقة التحريك، وجودة الألوان والصوت السينمائي.",
      en: "Industry-standard pipeline optimized for speed, precision keyframes, and cinema-grade color & audio."
    },
    items: [
      { abbr: "Ae", name: "Adobe After Effects", badge: "PRIMARY", color: "#9999FF",
        desc: { ar: "تحريك احترافي عبر Graph Editor ، تتبع كاميرا 3D، جرافيك HUD، وأنظمة النصوص الحركية.",
                en: "Custom Graph Editor curves, 3D camera tracking, HUD/AR callouts, and kinetic motion systems." } },
      { abbr: "Pr", name: "Adobe Premiere Pro", badge: "", color: "#EA77FF",
        desc: { ar: "مونتاج متعدد الكاميرات، قص إيقاعي سريع، وإدارة المشاريع الضخمة بسلاسة تامة.",
                en: "Multi-cam narrative assembly, high-speed rhythm cutting, dynamic proxy workflows & XML roundtripping." } },
      { abbr: "Cc", name: "CapCut", badge: "", color: "#FFFFFF",
        desc: { ar: "قص سريع للريلز، كابشن تلقائي متزامن، وقوالب جاهزة تسرّع تسليم النسخ القصيرة.",
                en: "Fast Reels assembly, auto-synced captions, and ready templates that speed up short-form turnaround." } },
      { abbr: "Dv", name: "DaVinci Resolve", badge: "", color: "#4ADE80",
        desc: { ar: "تلوين سينمائي متقدم بنظام العقد (Nodes)، محاكاة أفلام السينما، وضبط ألوان البشرة.",
                en: "Node-based color grading, LOG-to-Rec.709 film emulation, skin-tone isolation, and halation looks." } },
      { abbr: "Sfx", name: "Sound Design & SFX", badge: "", color: "#FBBF24",
        desc: { ar: "بناء طبقات المؤثرات الصوتية (Risers & Impacts)، تنقية الصوت، وموازنة المستويات الصوتية.",
                en: "Tactile risers, sub-drops, foley layering, vocal clarity EQ, and broadcast-standard loudness mastering." } }
    ]
  },

  /* ------------------------------------------------------------------
     خطوات العمل
     ------------------------------------------------------------------ */
  workflow: {
    eyebrow: { ar: "// خطوات العمل", en: "// SEAMLESS EXECUTION" },
    title:   { ar: "من رابط الملفات الخام إلى فيديو جاهز للنشر", en: "From Raw Drive Link to a Publish-Ready Cut" },
    steps: [
      { num: "01", title: { ar: "استلام الملفات والتصور", en: "Brief & Raw Footage" },
        desc: { ar: "مشاركة رابط Google Drive للقطات الخام، والأمثلة المرجعية، والهدف من الفيديو.",
                en: "Share your Google Drive/Frame.io footage, references, and target retention goals." } },
      { num: "02", title: { ar: "المونتاج المبدئي والإيقاع", en: "Rough Cut & Pacing" },
        desc: { ar: "بناء القصة، حذف الفراغات، وضبط خطاف البداية والإيقاع العام للفيديو.",
                en: "Structuring the story arc, trimming dead air, and locking the hook & narrative rhythm." } },
      { num: "03", title: { ar: "الموشن جرافيك والصوت", en: "Motion Graphics & SFX" },
        desc: { ar: "إضافة تحريكات After Effects، جرافيك HUD، لقطات B-Roll ، والمؤثرات الصوتية.",
                en: "Injecting custom After Effects animations, HUD overlays, B-roll, and immersive sound design." } },
      { num: "04", title: { ar: "التلوين والتسليم النهائي", en: "Final Polish & Delivery" },
        desc: { ar: "التلوين السينمائي، تنفيذ التعديلات بدقة، والتصدير بجودة 1080p (و 4K عند الطلب).",
                en: "Color grading, fast frame-accurate revisions, and final 1080p export (4K on request)." } }
    ]
  },

  /* ------------------------------------------------------------------
     نبذة عن نبهان
     ------------------------------------------------------------------ */
  about: {
    eyebrow: { ar: "// نبذة", en: "// ABOUT" },
    title:   { ar: "مونتير بيشتغل كأنه شريك في مشروعك", en: "An editor who treats your project like his own" },
    subtitle: {
      ar: "مش بس بقص لقطات — ببني إيقاع بصري خلاصته إن المشاهد يكمّل للآخر.",
      en: "I don’t just cut clips — I build a visual rhythm whose payoff is that viewers stay until the end."
    },
    bio: [
      {
        ar: "أنا محمد مصطفى (نبهان) — مونتير فيديو ومصمم موشن جرافيك. شغلي بيبدأ من اللقطات الخام وبيوصل لفيديو جاهز للنشر، قرارات القص فيه مبنية على الإيقاع والمؤثر الصوتي مش على «الشكل» بس.",
        en: "I’m Mohamad Mostafa (Nabhan) — a video editor & motion graphics designer. My work starts from raw footage and ends with a publish-ready video, where every cut is driven by rhythm and sound rather than looks alone."
      },
      {
        ar: "الأعمال اللي هنا: إعلان عيادة أسنان، براند ملابس رياضي، محتوى تعليمي، وكواليس براند ملابس بموشن HUD — وكل مشروع بيبدأ بفهم الجمهور قبل فتح خط الزمن.",
        en: "The work here: a dental clinic ad, a sportswear brand, educational content, and fashion-brand BTS with HUD motion — and every project starts with understanding the audience before opening the timeline."
      }
    ],
    points: [
      { ar: "متخصص في الريلز عالية الاحتفاظ بالمشاهد", en: "Short-form built for retention" },
      { ar: "نماذج شغل في: قطاع طبي، ملابس رياضية، محتوى تعليمي، وأزياء", en: "Sample work across healthcare, sportswear, educational content & fashion" },
      { ar: "نسخة أولى سريعة وتسليم منضبط بالمواعيد", en: "Fast first cut, reliable deadlines" },
      { ar: "تواصل مباشر على واتساب طوال مدة التنفيذ", en: "Direct WhatsApp line throughout the project" }
    ],
    cta: { ar: "ابدأ مشروعك", en: "Start Your Project" }
  },

  /* ------------------------------------------------------------------
     التواصل
     ------------------------------------------------------------------ */
  contact: {
    eyebrow: { ar: "// ابدأ مشروعك الآن", en: "// START A PROJECT" },
    title:   { ar: "جاهز للارتقاء بمستوى فيديوهاتك القادمة؟", en: "Ready to Elevate Your Next Video?" },
    subtitle: {
      ar: "سواء كنت تحتاج إلى مونتاج فيديو إعلاني واحد أو شراكة شهرية مستمرة لصناعة المحتوى، أرسل تفاصيل مشروعك ولنبدأ العمل.",
      en: "Whether you need a single high-impact commercial edit or a dedicated monthly content partner, send over your vision and let’s cut."
    },

    whatsapp_label: { ar: "تواصل مباشر عبر واتساب", en: "WhatsApp Direct" },
    whatsapp_number: "201212439985",          // رقم الواتساب بكود الدولة بدون +
    whatsapp_display: "+20 121 243 9985",     // الشكل اللي هيظهر في الموقع
    email: "nabhanlvideoeditor@gmail.com",
    email_label: { ar: "البريد الإلكتروني للعمل (اضغط للنسخ)", en: "Business Inquiries (Click to Copy)" },

    socials_label: { ar: "تابع أرشيف الأعمال", en: "FOLLOW THE ARCHIVE" },
    socials: [
      { icon: "instagram", label: "Instagram", url: "https://instagram.com/nabhan.editing" },
      { icon: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/mohamad-mostafa-editor/" },
      { icon: "tiktok",    label: "TikTok",    url: "" },
      { icon: "youtube",   label: "YouTube",   url: "" },
      { icon: "facebook",  label: "Facebook",  url: "" }
    ],

    form: {
      name_label:  { ar: "الاسم أو العلامة التجارية *", en: "Your Name / Brand *" },
      email_label: { ar: "البريد الإلكتروني أو رقم الواتساب *", en: "Email or WhatsApp *" },
      type_label:  { ar: "نوع المشروع المطلوب", en: "Project Format" },
      ref_label:   { ar: "رابط الملفات الخام أو فيديو مرجعي", en: "Footage or Reference Link" },
      budget_label:{ ar: "الميزانية التقريبية (اختياري)", en: "Approximate Budget (Optional)" },
      budget_placeholder: { ar: "اكتب الميزانية التقريبية (اختياري)", en: "Your approximate budget (optional)" },
      deadline_label:{ ar: "موعد التسليم المطلوب (اختياري)", en: "Requested Deadline (Optional)" },
      deadline_hint: { ar: "اختار الأقرب لاحتياجك، أو حدّد تاريخًا معينًا لو عندك موعد ثابت.", en: "Pick what's closest, or choose a specific date if you have one." },
      deadline_options: [
        { value: "48h",      ar: "خلال 48 ساعة",       en: "Within 48 hours" },
        { value: "week",     ar: "خلال أسبوع",         en: "Within a week" },
        { value: "flexible", ar: "مرن — مش مستعجل",   en: "Flexible — no rush" }
      ],
      deadline_date_label: { ar: "أو تاريخ محدد (اختياري)", en: "Or a specific date (optional)" },
      deadline_clear: { ar: "مسح الاختيار", en: "Clear" },
      package_label: { ar: "الباقة المطلوبة", en: "Package" },
      goal_label: { ar: "هدف الفيديو والمنصة", en: "Goal & platform" },
      goal_placeholder: { ar: "مثال: مبيعات على إنستجرام / متابعين على تيك توك", en: "e.g. sales on Instagram / followers on TikTok" },
      clips_label: { ar: "عدد الكليبات ومدة الخامات تقريبًا", en: "Clip count & raw length" },
      clips_placeholder: { ar: "مثال: 10 كليبات، 20 دقيقة إجمالًا", en: "e.g. 10 clips, 20 minutes total" },
      caption_label: { ar: "لغة الكابشن", en: "Caption language" },
      caption_options: [
        { ar: "عربي", en: "Arabic" }, { ar: "إنجليزي", en: "English" },
        { ar: "عربي + إنجليزي", en: "Arabic + English" }, { ar: "من غير كابشن", en: "No captions" }
      ],
      ratio_label: { ar: "المقاس المطلوب", en: "Aspect ratio" },
      ratio_options: [
        { ar: "عمودي 9:16", en: "Vertical 9:16" }, { ar: "مربع 1:1", en: "Square 1:1" },
        { ar: "أفقي 16:9", en: "Horizontal 16:9" }, { ar: "أكثر من مقاس", en: "Multiple formats" }
      ],
      msg_label:   { ar: "تفاصيل المشروع *", en: "Project Brief *" },
      submit:      { ar: "إرسال عبر واتساب", en: "Send via WhatsApp" },
      submit_note: { ar: "بالضغط على إرسال هيفتح واتساب برسالة جاهزة — راجعها واضغط إرسال هناك.", en: "Submitting opens WhatsApp with a ready-made message — review it and press send there." },
      ok_title:    { ar: "اتفتح واتساب — كمّل الإرسال هناك", en: "WhatsApp opened — finish sending there" },
      ok_desc:     { ar: "راجع الرسالة الجاهزة في واتساب واضغط إرسال، وهيوصلك الرد هناك.",
                     en: "Review the ready-made message in WhatsApp and press send — you will get the reply there." },
      reset:       { ar: "إرسال مشروع آخر", en: "Send Another Brief" },
      // الاختيارات اللي هتظهر في قائمة "نوع المشروع"
      types: [
        { ar: "ريلز أساسي", en: "Basic Reel" },
        { ar: "ريلز احترافي", en: "Pro Reel" },
        { ar: "إعلان منتج", en: "Product Ad" },
        { ar: "باقة شهرية", en: "Monthly Pack" },
        { ar: "يوتيوب / فيديو طويل", en: "YouTube / Long-Form" },
        { ar: "مشروع آخر",         en: "Other" }
      ]
    }
  },

  /* أسئلة شائعة */
  faq: {
    eyebrow: { ar: "// أسئلة شائعة", en: "// FAQ" },
    title: { ar: "قبل ما نبدأ", en: "Before We Start" },
    subtitle: { ar: "إجابات سريعة عن الدفع والخامات والتعديلات والتسليم.", en: "Quick answers on payment, footage, revisions, and delivery." },
    items: [
      { q: { ar: "الدفع بيكون إزاي؟", en: "How does payment work?" },
        a: { ar: "50% مقدم قبل بدء الشغل، والباقي عند اعتماد النسخة النهائية وقبل التسليم من غير علامة مائية. وسيلة الدفع بنتفق عليها في المحادثة حسب بلدك.", en: "50% upfront before work starts, and the rest on approval of the final cut, before the clean delivery. The payment method is agreed in chat based on your country." } },
      { q: { ar: "أبعت الخامات إزاي؟", en: "How do I send my footage?" },
        a: { ar: "ارفعها على Google Drive أو WeTransfer وابعت الرابط في النموذج أو واتساب. الأفضل تبعتها مرة واحدة منظمة، ومدة التسليم بتبدأ بعد اكتمالها والاتفاق على الفكرة.", en: "Upload it to Google Drive or WeTransfer and send the link in the form or on WhatsApp. Sending everything organized in one go is best; turnaround starts once footage is complete and the idea is agreed." } },
      { q: { ar: "كام جولة تعديل؟", en: "How many revision rounds?" },
        a: { ar: "جولتين تعديل مجانًا في كل باقة، بشرط تكون في حدود الاتفاق الأصلي. أي جولة إضافية بسعر يُتفق عليه قبل التنفيذ.", en: "Two free revision rounds in every package, within the original agreed scope. Extra rounds are priced and agreed before work begins." } },
      { q: { ar: "التسليم بياخد قد إيه؟", en: "How long does delivery take?" },
        a: { ar: "الريلز خلال 48 ساعة من اكتمال الخامات، والإعلان من 3 إلى 4 أيام. التسليم المستعجل متاح بإضافة 50%.", en: "Reels within 48 hours of complete footage; product ads in 3–4 days. Rush delivery is available at +50%." } },
      { q: { ar: "أقدر آخد ملفات المشروع المفتوحة؟", en: "Can I get the open project files?" },
        a: { ar: "أيوه، ملفات المشروع متاحة بإضافة 50% من سعر الشغل، وبتتسلم بعد سداد المبلغ كاملًا.", en: "Yes — open project files are available at +50% of the project price, delivered after full payment." } }
    ]
  },

  /* ------------------------------------------------------------------
     الفوتر
     ------------------------------------------------------------------ */
  footer: {
    copy: { ar: "© 2026 نبهان. جميع الحقوق محفوظة.", en: "© 2026 Nabhan. All Rights Reserved." },
    tag:  { ar: "مصمم لصناعة محتوى بصري عالي التأثير", en: "CRAFTED FOR HIGH-RETENTION STORYTELLING" }
  },

  /* ------------------------------------------------------------------
     صفحات الموقع الرسمية
     ------------------------------------------------------------------ */
  legal: {
    privacy: "privacy.html",
    privacy_label: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
    terms_label:   { ar: "الشروط والأحكام", en: "Terms of Service" }
  },

  /* ------------------------------------------------------------------
     الإعلانات — عشان تكسب من الزيارات
     ------------------------------------------------------------------
     فعّلها لما يجيك موافقة Google AdSense:
     1) enabled: true
     2) client: "ca-pub-XXXXXXXXXXXXXXXX"  (من كود AdSense بتاعك)
     3) slots: رقم الـ data-ad-slot لكل مساحة من لوحة AdSense
     لحد ما تفعلها، المكان فلااض ومش بيظهر حاجة.
     ------------------------------------------------------------------ */
  ads: {
    enabled: false,
    client: "",
    slots: { leaderboard: "", infeed: "" },
    label: { ar: "إعلان", en: "Advertisement" }
  }
};

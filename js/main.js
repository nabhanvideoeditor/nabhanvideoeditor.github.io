/* =====================================================================
   موقع نبهان — المنطق والتفاعل والمؤثرات
   كل المحتوى بييجي من js/content.js
   ===================================================================== */
(function () {
  'use strict';

  var S = SITE;

  /* ------------------------- أدوات مساعدة ------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // عزل المصطلحات اللاتينية/الأرقام داخل النص العربي حتى لا تنعكس علامات الترقيم
  function bidi(str) {
    var out = esc(str);
    if (currentLang !== 'ar') return out;
    var wrap = function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; };
    out = out.replace(/\(\s*-?\d+\s*LUFS\s*\)/g, wrap);
    out = out.replace(/\d+\s*[×x]\s*\d+/g, wrap);
    out = out.replace(/\b(?:After Effects|Premiere Pro|CapCut|DaVinci Resolve|Graph Editor|Speed Ramps|Motion Tracking|First 3-Second Hook|Risers &amp; Impacts|B-Roll|UI\/HUD|HUD|Nodes|4K\/1080p|3D)\b/g, wrap);
    return out;
  }


  /* ------------------------- اللهجات حسب بلد الزائر -------------------------
     مصر: مصري (النص الأصلي في content.js) · الخليج: خليجي ·
     باقي الدول العربية: فصحى مبسطة · باقي العالم: إنجليزي.
     النصوص العربية المحايدة أصلًا بتفضل زي ما هي في الخليجي والفصحى،
     والجدول ده بيبدّل بس العبارات العامية المصرية. */
  var DIALECT_OVERRIDES = {
    'لقطاتك حلوة… ': ['لقطاتك حلوة… ', 'لقطاتك جميلة… '],
    'ناقصها بس شوية دلع': ['بس ناقصها شوية لمسة', 'ينقصها فقط بعض اللمسات'],
    'شوف الأعمال': ['شوف الأعمال', 'شاهد الأعمال'],
    'شاهد الشوريل': ['شوف الشوريل', 'شاهد الشوريل'],
    'مفيش أعمال مضافة للتصنيف ده لسه.': ['ما فيه أعمال مضافة لهالتصنيف للحين.', 'لا توجد أعمال مضافة لهذا التصنيف بعد.'],
    'الأسعار بتظهر بعملة بلدك تلقائيًا. كل باقة سعرها «يبدأ من» حسب صعوبة الشغل ومدة الخامات.': ['الأسعار تظهر بعملة بلدك تلقائيًا. كل باقة سعرها «يبدأ من» حسب صعوبة الشغل ومدة الخامات.', 'تظهر الأسعار بعملة بلدك تلقائيًا. سعر كل باقة «يبدأ من» حسب صعوبة العمل ومدة المواد الخام.'],
    '50% مقدم قبل بدء الشغل · مدة التسليم تبدأ بعد استلام الخامات كاملة والاتفاق على الفكرة · السعر النهائي بيتأكد بعد مراجعة الخامات ومدتها': ['50% مقدم قبل بدء الشغل · مدة التسليم تبدأ بعد استلام الخامات كاملة والاتفاق على الفكرة · السعر النهائي يتأكد بعد مراجعة الخامات ومدتها', '50% مقدمًا قبل بدء العمل · تبدأ مدة التسليم بعد استلام المواد كاملة والاتفاق على الفكرة · يُؤكَّد السعر النهائي بعد مراجعة المواد ومدتها'],
    'إيه اللي ممكن يرفع السعر؟': ['وش اللي ممكن يرفع السعر؟', 'ما الذي قد يرفع السعر؟'],
    'لصناع المحتوى اللي عايزين نشر منتظم بجودة نظيفة من غير تعقيد.': ['لصنّاع المحتوى اللي يبغون نشر منتظم بجودة نظيفة بدون تعقيد.', 'لصنّاع المحتوى الذين يريدون نشرًا منتظمًا بجودة نظيفة دون تعقيد.'],
    'لصناع المحتوى والبراندات اللي هدفهم المشاهد يكمل ويتفاعل، مش يتفرج ويمشي.': ['لصنّاع المحتوى والبراندات اللي هدفهم المشاهد يكمّل ويتفاعل، مو يتفرج ويمشي.', 'لصنّاع المحتوى والعلامات التجارية الذين يريدون أن يُكمل المشاهد ويتفاعل، لا أن يشاهد ثم يغادر.'],
    'كل الأساسي + بناء احتفاظ بالمشاهد لحد آخر ثانية': ['كل الأساسي + بناء احتفاظ بالمشاهد لين آخر ثانية', 'كل ما في الأساسي + بنية تُبقي المشاهد حتى آخر ثانية'],
    'للبراندات والعيادات والمحلات اللي عايزة إعلان يبيع، مش فيديو حلو وخلاص.': ['للبراندات والعيادات والمحلات اللي تبغى إعلان يبيع، مو فيديو حلو وبس.', 'للعلامات التجارية والعيادات والمتاجر التي تريد إعلانًا يبيع، لا فيديو جميلًا فقط.'],
    'نسخة من غير كابشن للإعلانات الممولة عند الطلب': ['نسخة بدون كابشن للإعلانات الممولة عند الطلب', 'نسخة دون ترجمة نصية للإعلانات الممولة عند الطلب'],
    'للي بينشر باستمرار وعايز مونتير ثابت فاهم صوته وشكله من غير شرح كل مرة.': ['للي ينشر باستمرار ويبغى مونتير ثابت فاهم صوته وشكله بدون شرح كل مرة.', 'لمن ينشر باستمرار ويريد مونتيرًا ثابتًا يفهم صوته وأسلوبه دون شرح في كل مرة.'],
    'مراجعة شهرية: إيه اشتغل وإيه يتظبط': ['مراجعة شهرية: وش اشتغل ووش يحتاج تعديل', 'مراجعة شهرية: ما الذي نجح وما الذي يحتاج إلى تحسين'],
    'مونتير بيشتغل كأنه شريك في مشروعك': ['مونتير يشتغل كأنه شريك في مشروعك', 'مونتير يعمل كأنه شريك في مشروعك'],
    'مش بس بقص لقطات — ببني إيقاع بصري خلاصته إن المشاهد يكمّل للآخر.': ['مو بس أقص لقطات — أبني إيقاع بصري يخلي المشاهد يكمّل للآخر.', 'لا أكتفي بقصّ اللقطات — أبني إيقاعًا بصريًا يجعل المشاهد يُكمل حتى النهاية.'],
    'أنا محمد مصطفى (نبهان) — مونتير فيديو ومصمم موشن جرافيك. شغلي بيبدأ من اللقطات الخام وبيوصل لفيديو جاهز للنشر، قرارات القص فيه مبنية على الإيقاع والمؤثر الصوتي مش على «الشكل» بس.': ['أنا محمد مصطفى (نبهان) — مونتير فيديو ومصمم موشن جرافيك. شغلي يبدأ من اللقطات الخام ويوصل لفيديو جاهز للنشر، وقرارات القص فيه مبنية على الإيقاع والمؤثر الصوتي مو على «الشكل» بس.', 'أنا محمد مصطفى (نبهان) — مونتير فيديو ومصمم موشن جرافيك. يبدأ عملي من اللقطات الخام وينتهي بفيديو جاهز للنشر، وقرارات القصّ فيه مبنية على الإيقاع والمؤثر الصوتي لا على «الشكل» فقط.'],
    'الأعمال اللي هنا: إعلان عيادة أسنان، براند ملابس رياضي، محتوى تعليمي، وكواليس براند ملابس بموشن HUD — وكل مشروع بيبدأ بفهم الجمهور قبل فتح خط الزمن.': ['الأعمال اللي هنا: إعلان عيادة أسنان، براند ملابس رياضي، محتوى تعليمي، وكواليس براند ملابس بموشن HUD — وكل مشروع يبدأ بفهم الجمهور قبل فتح خط الزمن.', 'الأعمال المعروضة هنا: إعلان عيادة أسنان، وعلامة ملابس رياضية، ومحتوى تعليمي، وكواليس علامة ملابس بموشن HUD — وكل مشروع يبدأ بفهم الجمهور قبل فتح خط الزمن.'],
    'اختار الأقرب لاحتياجك، أو حدّد تاريخًا معينًا لو عندك موعد ثابت.': ['اختر الأقرب لاحتياجك، أو حدّد تاريخ معين لو عندك موعد ثابت.', 'اختر الأقرب إلى احتياجك، أو حدّد تاريخًا معينًا إن كان لديك موعد ثابت.'],
    'مرن — مش مستعجل': ['مرن — مو مستعجل', 'مرن — غير مستعجل'],
    'من غير كابشن': ['بدون كابشن', 'دون ترجمة نصية'],
    'بالضغط على إرسال هيفتح واتساب برسالة جاهزة — راجعها واضغط إرسال هناك.': ['بالضغط على إرسال بيفتح واتساب برسالة جاهزة — راجعها واضغط إرسال هناك.', 'بالضغط على إرسال سيُفتح واتساب برسالة جاهزة — راجعها ثم اضغط إرسال هناك.'],
    'اتفتح واتساب — كمّل الإرسال هناك': ['انفتح واتساب — كمّل الإرسال هناك', 'فُتح واتساب — أكمل الإرسال هناك'],
    'راجع الرسالة الجاهزة في واتساب واضغط إرسال، وهيوصلك الرد هناك.': ['راجع الرسالة الجاهزة في واتساب واضغط إرسال، وبيوصلك الرد هناك.', 'راجع الرسالة الجاهزة في واتساب واضغط إرسال، وسيصلك الرد هناك.'],
    'الدفع بيكون إزاي؟': ['الدفع كيف يكون؟', 'كيف يكون الدفع؟'],
    '50% مقدم قبل بدء الشغل، والباقي عند اعتماد النسخة النهائية وقبل التسليم من غير علامة مائية. وسيلة الدفع بنتفق عليها في المحادثة حسب بلدك.': ['50% مقدم قبل بدء الشغل، والباقي عند اعتماد النسخة النهائية وقبل التسليم بدون علامة مائية. وسيلة الدفع نتفق عليها في المحادثة حسب بلدك.', '50% مقدمًا قبل بدء العمل، والباقي عند اعتماد النسخة النهائية وقبل التسليم دون علامة مائية. نتفق على وسيلة الدفع في المحادثة حسب بلدك.'],
    'أبعت الخامات إزاي؟': ['كيف أرسل الخامات؟', 'كيف أرسل المواد الخام؟'],
    'ارفعها على Google Drive أو WeTransfer وابعت الرابط في النموذج أو واتساب. الأفضل تبعتها مرة واحدة منظمة، ومدة التسليم بتبدأ بعد اكتمالها والاتفاق على الفكرة.': ['ارفعها على Google Drive أو WeTransfer وارسِل الرابط في النموذج أو واتساب. الأفضل ترسلها مرة وحدة منظمة، ومدة التسليم تبدأ بعد اكتمالها والاتفاق على الفكرة.', 'ارفعها على Google Drive أو WeTransfer وأرسل الرابط في النموذج أو عبر واتساب. الأفضل إرسالها مرة واحدة منظمة، وتبدأ مدة التسليم بعد اكتمالها والاتفاق على الفكرة.'],
    'كام جولة تعديل؟': ['كم جولة تعديل؟', 'كم جولة تعديل؟'],
    'جولتين تعديل مجانًا في كل باقة، بشرط تكون في حدود الاتفاق الأصلي. أي جولة إضافية بسعر يُتفق عليه قبل التنفيذ.': ['جولتين تعديل مجانًا في كل باقة، بشرط تكون ضمن الاتفاق الأصلي. أي جولة إضافية بسعر يُتفق عليه قبل التنفيذ.', 'جولتا تعديل مجانًا في كل باقة، بشرط أن تكونا ضمن الاتفاق الأصلي. وأي جولة إضافية بسعر يُتفق عليه قبل التنفيذ.'],
    'التسليم بياخد قد إيه؟': ['التسليم كم ياخذ؟', 'كم يستغرق التسليم؟'],
    'الريلز خلال 48 ساعة من اكتمال الخامات، والإعلان من 3 إلى 4 أيام. التسليم المستعجل متاح بإضافة 50%.': ['الريلز خلال 48 ساعة من اكتمال الخامات، والإعلان من 3 إلى 4 أيام. التسليم المستعجل متاح بإضافة 50%.', 'الريلز خلال 48 ساعة من اكتمال المواد، والإعلان من 3 إلى 4 أيام. والتسليم المستعجل متاح بإضافة 50%.'],
    'أقدر آخد ملفات المشروع المفتوحة؟': ['أقدر آخذ ملفات المشروع المفتوحة؟', 'هل يمكنني الحصول على ملفات المشروع المفتوحة؟'],
    'أيوه، ملفات المشروع متاحة بإضافة 50% من سعر الشغل، وبتتسلم بعد سداد المبلغ كاملًا.': ['إيه، ملفات المشروع متاحة بإضافة 50% من سعر الشغل، وتتسلم بعد سداد المبلغ كاملًا.', 'نعم، ملفات المشروع متاحة بإضافة 50% من سعر العمل، وتُسلَّم بعد سداد المبلغ كاملًا.'],
    'من فضلك اكتب رابطًا صحيحًا يبدأ بـ https:// أو سيب الخانة فاضية.': ['فضلًا اكتب رابط صحيح يبدأ بـ https:// أو خلّ الخانة فاضية.', 'من فضلك اكتب رابطًا صحيحًا يبدأ بـ https:// أو اترك الخانة فارغة.'],
    'من فضلك اختار تاريخ تسليم من النهارده أو بعده، أو سيب الخانة فاضية.': ['فضلًا اختر تاريخ تسليم من اليوم أو بعده، أو خلّ الخانة فاضية.', 'من فضلك اختر تاريخ تسليم من اليوم أو بعده، أو اترك الخانة فارغة.'],
    'أو املأ نموذج المشروع': ['أو عبّ نموذج المشروع', 'أو املأ نموذج المشروع'],
    'يعني {per} {currency} للريلز الواحد بدل {pro} — توفير {save}%': ['يعني {per} {currency} للريلز الواحد بدل {pro} — توفير {save}%', 'أي {per} {currency} للريلز الواحد بدلًا من {pro} — توفير {save}%'],
    'نبهان — الشوريل الرسمي': ['نبهان — الشوريل الرسمي', 'نبهان — العرض الرسمي']
  };

  function dialectText(arText) {
    if (currentLang !== 'ar' || currentDialect === 'eg') return arText;
    var o = DIALECT_OVERRIDES[arText];
    if (!o) return arText;
    return currentDialect === 'gulf' ? o[0] : o[1];
  }

  /* نص عربي بثلاث لهجات: مصري / خليجي / فصحى مبسطة */
  function A(eg, gulf, fusha) {
    if (currentDialect === 'gulf') return gulf;
    if (currentDialect === 'fusha') return fusha;
    return eg;
  }

  // نص ثنائي اللغة
  function L(obj) {
    if (obj == null) return '';
    if (typeof obj === 'object') {
      if (currentLang === 'ar' && obj.ar != null) return dialectText(obj.ar);
      return obj[currentLang] != null ? obj[currentLang] : (obj.en != null ? obj.en : '');
    }
    return obj;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTime(sec) {
    sec = Math.max(0, sec || 0);
    var f = Math.floor((sec % 1) * 24);
    var s = Math.floor(sec) % 60;
    var m = Math.floor(sec / 60) % 60;
    var h = Math.floor(sec / 3600);
    return pad(h) + ':' + pad(m) + ':' + pad(s) + ':' + pad(f);
  }

  /* ------------------------- الأيقونات ------------------------- */
  var ICONS = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15l13-7.5z"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5"/></svg>',
    bezier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20C4 8 20 16 20 4"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="4" r="2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/></svg>',
    volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    volumeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.35 2.4 1.85 4.15 4.25 4.45V10.1c-1.6 0-3.05-.5-4.25-1.35v6.15A5.9 5.9 0 1 1 10.6 9c.35 0 .7.02 1.05.08v2.9a2.95 2.95 0 1 0 2.1 2.82V3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 8.2h2.4V4.7h-2.4c-2.3 0-4.1 1.8-4.1 4.1v2.1H8v3.4h2.4v7h3.5v-7h2.6l.5-3.4h-3.1V9c0-.5.4-.8.6-.8z"/></svg>',
    vimeo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.4c-.1 2-1.5 4.7-4.2 8.1-2.8 3.6-5.2 5.4-7.2 5.4-1.2 0-2.2-1.1-3.1-3.4L5.9 12c-.6-2.3-1.3-3.4-2-3.4-.2 0-.7.3-1.6.9L1.3 8.2c1-.9 2-1.8 3-2.7 1.4-1.2 2.4-1.8 3.1-1.9 1.6-.2 2.6.9 3 3.1.4 2.5.7 4 .9 4.6.5 2.3 1 3.4 1.7 3.4.5 0 1.2-.7 2.1-2.2.9-1.5 1.4-2.6 1.5-3.4.1-1.3-.4-1.9-1.5-1.9-.5 0-1 .1-1.6.4 1.1-3.4 3.1-5.1 6.1-5 2.2.1 3.2 1.5 3.1 4.1z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.2 11.1c.8-.4 1.3-1.1 1.3-2.1 0-2-1.5-2.9-3.6-2.9H2v11.6h5.1c2.2 0 4-1 4-3.2 0-1.3-.6-2.3-1.9-2.4zM4.6 8.2h1.9c.9 0 1.6.3 1.6 1.3 0 .9-.6 1.3-1.5 1.3H4.6V8.2zm2.1 7.4H4.6v-3h2.2c1.1 0 1.8.5 1.8 1.6 0 1.1-.8 1.4-1.9 1.4zM21.5 8h-5v.9h5V8zM18.9 10.3c-2.5 0-4.1 1.8-4.1 4.2 0 2.5 1.6 4.2 4.2 4.2 1.9 0 3.1-.9 3.7-2.5h-2c-.2.6-.8 1-1.6 1-1 0-1.6-.6-1.7-1.7h5.4v-.6c0-2.5-1.4-4.6-3.9-4.6zm-1.6 3.4c.1-.9.7-1.5 1.6-1.5s1.5.6 1.6 1.5h-3.2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.6H3.6V21h3.3V8.6zM5.2 3.5a1.9 1.9 0 1 0 0 3.9 1.9 1.9 0 0 0 0-3.9zM21 13.4c0-3.3-1.8-4.9-4.2-4.9-1.9 0-2.8 1-3.3 1.8V8.6H10.2V21h3.3v-6.5c0-1.5.6-2.4 1.9-2.4 1.2 0 1.9.8 1.9 2.4V21H21v-7.6z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-5.9-5.8 5.9H1.5l7.5-8.6L1 3h6.6l4.6 5.4L17.5 3zm-1.1 16.1h1.8L7.7 4.8H5.8l10.6 14.3z"/></svg>'
  };
  function icon(name) { return ICONS[name] || ICONS.video; }

  /* ------------------------- الحالة ------------------------- */
  var currentLang = S.meta.defaultLang || 'ar';
  var currentDialect = 'eg'; /* eg مصري · gulf خليجي · fusha فصحى مبسطة */
  var geoCountry = null;
  var langManual = false; /* الزائر بدّل اللغة بنفسه — اختياره يفضل على الـgeo */
  var currentFilter = 'all';
  /* منطقة التسعير الحالية — بتتحدد من بلد الزائر (geo) بس، من غير أي تبديل يدوي */
  var pricingRegion = 'INTL';
  var pricingResolved = false; /* الأسعار مخفية لحد ما بلد الزائر تتحدد — مفيش عملة غلط تظهر الأول */
  try {
    sessionStorage.removeItem('nabhan-pricing-region'); /* تجاهل أي اختيار يدوي قديم */
    var cachedCountry = sessionStorage.getItem('nabhan-geo-country');
    if (cachedCountry) {
      geoCountry = String(cachedCountry).toUpperCase();
      pricingRegion = regionForCountry(geoCountry); pricingResolved = true;
      var cachedLoc = localeForCountry(geoCountry);
      currentLang = cachedLoc.lang;
      if (cachedLoc.lang === 'ar') currentDialect = cachedLoc.dialect;
    }
  } catch (e) {}
  var soundOn = S.meta.sound === true;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    var savedLang = localStorage.getItem('nabhan-lang');
    if (localStorage.getItem('nabhan-lang-manual') === '1' && (savedLang === 'ar' || savedLang === 'en')) {
      currentLang = savedLang;
      langManual = true;
    }
    var savedSound = localStorage.getItem('nabhan-sound-v2');
    if (savedSound === '0' || savedSound === '1') soundOn = savedSound === '1';
  } catch (e) {}

  /* ------------------------- المؤثرات الصوتية ------------------------- */
  var audioCtx = null;
  function ac() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { try { audioCtx = new AC(); } catch (e) { audioCtx = null; } }
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, dur, type, gain, delay) {
    if (!soundOn) return;
    var ctx = ac(); if (!ctx) return;
    var t = ctx.currentTime + (delay || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.05, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function noiseBurst(dur, gain, freq) {
    if (!soundOn) return;
    var ctx = ac(); if (!ctx) return;
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = 0.9;
    var g = ctx.createGain(); g.gain.value = gain || 0.06;
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    src.start();
  }
  // ضوضاء بمرشح متدرج التردد (Whoosh / Cut)
  function sweep(dur, f0, f1, gain, type) {
    if (!soundOn) return;
    var ctx = ac(); if (!ctx) return;
    var t = ctx.currentTime;
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var flt = ctx.createBiquadFilter(); flt.type = type || 'bandpass'; flt.Q.value = 1.1;
    flt.frequency.setValueAtTime(Math.max(40, f0), t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(60, f1), t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(ctx.destination);
    src.start(t); src.stop(t + dur + 0.02);
  }

  var sfx = {
    hover:   function () {},
    click:   function () { noiseBurst(.018, .035, 2100); tone(420, .035, 'sine', .018); },
    toggle:  function () { tone(520, .07, 'triangle', .028); tone(780, .09, 'triangle', .022, .06); },
    whoosh:  function () { sweep(.42, 140, 1500, .05); tone(90, .18, 'sine', .02, .03); },
    clack:   function () { noiseBurst(.04, .07, 2600); noiseBurst(.03, .05, 1500); tone(120, .1, 'sine', .03, .01); },
    cut:     function () { sweep(.16, 1800, 380, .055, 'highpass'); noiseBurst(.025, .045, 3000); },
    shutter: function () { noiseBurst(.024, .07, 3600); noiseBurst(.024, .055, 2200); tone(75, .1, 'sine', .032, .01); },
    send:    function () { tone(587, .12, 'sine', .03); sweep(.22, 700, 1600, .018, 'highpass'); }
  };

  /* ------------------------- الهيدر ------------------------- */
  function renderHeader() {
    var brand = L(S.meta.brand) || S.meta.brand;
    var owner = L({ ar: S.meta.owner_ar, en: S.meta.owner_en });
    var navLinks = [
      { href: '#work', label: L(S.nav.work) },
      { href: '#services', label: L(S.nav.services) },
      { href: '#pricing', label: L(S.nav.pricing) },
      { href: '#arsenal', label: L(S.nav.arsenal) },
      { href: '#about', label: L(S.nav.about) },
      { href: '#faq', label: L(S.nav.faq) },
      { href: '#contact', label: L(S.nav.contact) }
    ];

    var html = ''
      + '<div class="header-inner">'
      +   '<a class="brand" href="#top" aria-label="' + esc(brand) + '">'
      +     '<span class="brand-logo-wrap">'
      +       '<span class="brand-logo-anim">'
      +         '<span class="logo-layer logo-base" aria-hidden="true"></span>'
      +         '<span class="logo-layer logo-letters" aria-hidden="true"></span>'
      +         '<span class="brand-logo-shine" aria-hidden="true"></span>'
      +       '</span>'
      +     '</span>'
      +     '<span class="brand-text">'
      +       '<span class="brand-name">' + esc(brand) + '</span>'
      +       (owner && brand && owner.toLowerCase() !== brand.toLowerCase() ? '<span class="brand-sub">' + esc(owner) + '</span>' : '')
      +     '</span>'
      +   '</a>'
      +   '<nav class="main-nav" aria-label="Main">'
      +     navLinks.map(function (l) { return '<a href="' + l.href + '">' + esc(l.label) + '</a>'; }).join('')
      +   '</nav>'
      +   '<div class="header-actions">'
      +     '<span class="timecode" id="hdrTimecode"><span class="rec"></span><span class="tc-val" id="tcVal">00:00:00:00</span></span>'
      +     '<button class="lang-toggle" id="langToggle" type="button" aria-label="Switch language">'
      +       icon('globe') + '<span id="langLabel">' + (currentLang === 'ar' ? 'EN' : 'عربي') + '</span>'
      +     '</button>'
      +     '<button class="sound-toggle" id="soundToggle" type="button" aria-label="' + (currentLang === 'ar' ? 'مؤثرات صوتية للموقع فقط' : 'Site sound effects only') + '" title="' + (currentLang === 'ar' ? 'مؤثرات صوتية للموقع فقط' : 'Site sound effects only') + '" aria-pressed="' + (soundOn ? 'true' : 'false') + '">'
      +       icon(soundOn ? 'volume' : 'volumeOff') + '</button>'
      +     '<button class="palette-btn" id="paletteBtn" type="button" aria-label="Site style / ستايل الموقع">' + icon('palette') + '</button>'
      +     '<div class="palette-pop" id="palettePop"></div>'
      +     '<a href="#contact" class="btn btn-primary btn-sm header-cta">' + esc(L(S.nav.cta)) + '</a>'
      +     '<button class="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-controls="mobileMenu" aria-expanded="false">' + icon('menu') + '</button>'
      +   '</div>'
      + '</div>'
      + '<div class="mobile-menu" id="mobileMenu">'
      +   navLinks.map(function (l) { return '<a href="' + l.href + '">' + esc(l.label) + '</a>'; }).join('')
      +   '<a href="#contact" class="btn btn-primary">' + esc(L(S.nav.cta)) + '</a>'
      + '</div>';

    $('#siteHeader').innerHTML = html;
    $('#langToggle').addEventListener('click', toggleLang);
    $('#soundToggle').addEventListener('click', toggleSound);
    var menuBtn = $('#menuBtn');
    var mobileMenu = $('#mobileMenu');
    menuBtn.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      sfx.click();
    });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem('nabhan-sound-v2', soundOn ? '1' : '0'); } catch (e) {}
    var btn = $('#soundToggle');
    if (btn) {
      btn.innerHTML = icon(soundOn ? 'volume' : 'volumeOff');
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    }
    if (soundOn) sfx.toggle();
  }

  /* ساعة الوقت الكودي */
  var clockStart = Date.now();
  function startClock() {
    if (reduceMotion) {
      var n = $('#tcVal'); if (n) n.textContent = '00:00:00:00';
      return;
    }
    (function tick() {
      var node = $('#tcVal');
      if (node) node.textContent = fmtTime((Date.now() - clockStart) / 1000);
      requestAnimationFrame(tick);
    })();
  }

  /* ------------------------- الهيرو ------------------------- */
  function words(text, cls) {
    return String(text).split(/\s+/).filter(Boolean).map(function (w, i) {
      return '<span class="w ' + (cls || '') + '" style="animation-delay:' + (i * 55) + 'ms">' + esc(w) + '</span>';
    }).join(' ');
  }

  function renderHero() {
    /* زرار الشوريل بيظهر بس لو فيه فيديو شوريل فعلاً */
    var hasReel = !!(S.showreel && S.showreel.videoUrl);
    var stats = (S.hero.stats || []).map(function (st, i) {
      return ''
        + '<div class="stat reveal" style="transition-delay:' + (i * 90) + 'ms">'
        +   '<div class="stat-value" data-value="' + esc(st.value) + '">' + esc(st.value) + '<span class="sfx">' + esc(st.suffix) + '</span></div>'
        +   '<div class="stat-label">' + esc(L({ ar: st.ar, en: st.en })) + '</div>'
        + '</div>';
    }).join('');

    var hlParts = String(L(S.hero.highlight)).split(/\s+/).filter(Boolean);
    var hlLast = hlParts.pop();
    var title = words(L(S.hero.title1)) + ' ' + words(hlParts.join(' '), 'hl-w')
      + ' <span class="hero-last"><span class="w hl-w">' + esc(hlLast) + '</span><img class="hero-wink" src="assets/img/mohamed-wink.webp" alt="" aria-hidden="true" loading="eager"></span>';
    var heroShots = (S.work.projects || []).slice(0, 3).map(function (proj, i) {
      return '<a class="hero-shot hero-shot--' + (i + 1) + '" href="#work" data-project="' + esc(proj.id) + '" aria-label="' + esc(L(proj.title)) + '">'
        + '<img src="' + esc(proj.thumb) + '" alt="" width="540" height="960" loading="eager" fetchpriority="high" decoding="sync">'
        + '<span class="hero-shot-tag" dir="ltr"><bdi dir="ltr">' + esc(proj.aspectRatio) + ' · ' + esc(proj.views) + '</bdi></span>'
        + '</a>';
    }).join('');
    var heroVisual = '<div class="hero-visual reveal is-active" aria-label="' + (currentLang === 'ar' ? 'نماذج من الأعمال' : 'Selected work preview') + '">'
      + '<div class="hero-visual-glow" aria-hidden="true"></div>'
      + heroShots
      + '<div class="hero-hud hero-hud--rec" aria-hidden="true"><span></span>REC</div>'
      + '<div class="hero-hud hero-hud--hud" aria-hidden="true">HUD · SFX</div>'
      + '<div class="hero-hud hero-hud--ratio" aria-hidden="true">9:16</div>'
      + '</div>';

    return ''
      + '<section class="hero bg-grid" id="top">'
      +   '<div class="hero-frame" aria-hidden="true"><i class="f-tl"></i><i class="f-tr"></i><i class="f-bl"></i><i class="f-br"></i></div>'
      +   '<div class="container">'
      +     '<div class="hero-layout"><div class="hero-copy">'
      +     '<div class="hero-top">'
      +       '<div class="pill reveal is-active"><span class="pill-dot"></span>' + esc(L(S.hero.badge)) + '</div>'
      +     '</div>'
      +      '<h1 class="hero-title">' + title + '</h1>'
      +     '<p class="hero-sub reveal is-active">' + bidi(L(S.hero.subtitle)) + '</p>'
      +     '<div class="hero-cta reveal is-active">'
      +       '<a class="btn btn-whatsapp btn-hero-primary" href="https://wa.me/' + esc(S.contact.whatsapp_number) + '?text=' + encodeURIComponent(currentLang === 'ar' ? A('أهلًا محمد، عايز أبدأ مشروع مونتاج. دي تفاصيله:', 'هلا محمد، أبغى أبدأ مشروع مونتاج. هذي تفاصيله:', 'مرحبًا محمد، أريد بدء مشروع مونتاج. هذه تفاصيله:') : 'Hi Mohamed, I would like to start a video editing project. Here are the details:') + '" target="_blank" rel="noopener noreferrer">' + icon('whatsapp') + '<span>' + (currentLang === 'ar' ? 'ابدأ مشروعك على واتساب' : 'Start your project on WhatsApp') + '</span></a>'
      +       '<a class="btn btn-ghost" href="#work">' + esc(L(S.hero.btn_work)) + ' ' + icon('arrowDown') + '</a>'
      +       (hasReel ? '<button class="btn btn-ghost" id="showreelBtn" type="button"><span class="play-badge">' + icon('play') + '</span>' + esc(L(S.hero.btn_reel)) + '</button>' : '')
      +     '</div>'
      +     '<p class="hero-anchor reveal is-active">' + esc(L(S.hero.anchor)) + ' <strong data-hero-price>' + (pricingResolved ? fmtPrice(pricingData().prices[1]) + ' ' + esc(L(S.pricing.currencies[pricingData().currency])) : '···') + '</strong> · ' + esc(L(S.hero.anchor_delivery)) + '</p>'
      +     '<div class="hero-audio reveal is-active">'
      +       '<div class="waveform">' + waveformBars(26) + '</div>'
      +       '<span class="wave-label">' + (currentLang === 'ar' ? 'هندسة صوتية · SFX' : 'SOUND DESIGN · SFX') + '</span>'
      +     '</div>'
      +     '</div>' + heroVisual + '</div>'
      +     (stats ? '<div class="stats">' + stats + '</div>' : '')
      +     '<div class="timeline-ruler" aria-hidden="true"><span class="track"><span class="playhead"></span></span></div>'
      +   '</div>'
      + '</section>';
  }

  /* ------------------------- الشريط المتحرك ------------------------- */
  function renderMarquee() {
    var half = S.montage.marquee.map(function (it) {
      return '<span class="marquee-item">' + esc(L(it)) + '</span>';
    }).join('');
    return '<div class="marquee" aria-hidden="true"><div class="marquee-track">' + half + half + '</div></div>';
  }

  /* ------------------------- تايم لاين المونتاج (خلفية) ------------------------- */
  function renderEditTimeline() {
    var tracks = [
      { label: 'V1', type: 'v', clips: [ { n: 'CAM A', s: 0, w: 22 }, { n: 'B-ROLL', s: 25, w: 16 }, { n: 'CAM B', s: 44, w: 22 }, { n: 'STILLS', s: 69, w: 16 } ] },
      { label: 'V2', type: 'g', clips: [ { n: 'LOWER 3RD', s: 6, w: 16 }, { n: 'HUD', s: 30, w: 20 }, { n: 'LOGO', s: 70, w: 14 } ] },
      { label: 'A1', type: 'a', clips: [ { n: 'DIALOGUE', s: 0, w: 32 }, { n: 'MUSIC', s: 32, w: 44 }, { n: 'SFX', s: 58, w: 32 } ] },
      { label: 'A2', type: 'a', clips: [ { n: 'AMB', s: 10, w: 80 } ] }
    ];
    var tickAt = [0, 5, 10, 15, 20, 25, 30];
    var ticks = tickAt.map(function (t) {
      var cls = t === 0 ? 'first' : (t === 30 ? 'last' : '');
      return '<span class="tl-tick ' + cls + '" style="left:' + (t / 30 * 100) + '%">' + (t < 10 ? '0' : '') + t + ':00</span>';
    }).join('');
    var rows = tracks.map(function (tr) {
      var clips = tr.clips.map(function (c) {
        return '<span class="tl-clip tl-clip--' + tr.type + '" style="left:' + c.s + '%;width:' + c.w + '%">' + c.n + '</span>';
      }).join('');
      return '<div class="tl-track"><span class="tl-label">' + tr.label + '</span><div class="tl-lane">' + clips + '</div></div>';
    }).join('');
    return ''
      + '<div class="edit-timeline" aria-hidden="true">'
      +   '<div class="tl-ruler">' + ticks + '</div>'
      +   '<div class="tl-tracks">' + rows + '</div>'
      +   '<div class="tl-playhead"></div>'
      + '</div>';
  }

  /* ------------------------- الأعمال ------------------------- */
  function renderWork() {
    var filters = [
      { key: 'all', label: L(S.work.filters.all) },
      { key: 'commercial', label: L(S.work.filters.commercial) },
      { key: 'reels', label: L(S.work.filters.reels) },
      { key: 'motion', label: L(S.work.filters.motion) }
    ];

    var head = ''
      + '<div class="section-head section-head--split reveal">'
      +   '<div>'
      +     '<p class="eyebrow">' + esc(L(S.work.eyebrow)) + '</p>'
      +     '<h2 class="section-title">' + esc(L(S.work.title)) + '</h2>'
      +   '</div>'
      +   '<div class="filter-tabs" id="filterTabs" role="tablist">'
      +     filters.map(function (f) {
              var count = f.key === 'all' ? S.work.projects.length : S.work.projects.filter(function (proj) { return (proj.categories || [proj.category]).indexOf(f.key) !== -1; }).length;
              return '<button class="filter-btn' + (f.key === currentFilter ? ' is-active' : '') + '" data-filter="' + f.key + '" type="button" aria-pressed="' + (f.key === currentFilter) + '"><span>' + esc(f.label) + '</span><span class="filter-count" aria-hidden="true">' + count + '</span></button>';
            }).join('')
      +   '</div>'
      + '</div>';

    var grid = '<div class="work-grid" id="portfolioGrid"></div>';

    var note = S.work.showNote
      ? '<div class="work-note">' + icon('info') + '<span>' + esc(L(S.work.note)) + '</span></div>'
      : '';

    return ''
      + '<section class="section" id="work">'
      +   '<div class="container">'
      +     head + grid + note
      +   '</div>'
      + '</section>';
  }

  function renderPortfolio() {
    var grid = $('#portfolioGrid');
    if (!grid) return;
    var list = currentFilter === 'all' ? S.work.projects : S.work.projects.filter(function (p) { return (p.categories || [p.category]).indexOf(currentFilter) !== -1; });

    if (!list.length) {
      grid.innerHTML = '<div class="work-note">' + icon('info') + '<span>' + esc(L(S.work.emptyNote || S.work.note)) + '</span></div>';
      observeReveals();
      return;
    }

    grid.innerHTML = list.map(function (p, i) {
      var tools = (p.tools || []).map(function (t) { return '<span class="tool-chip">' + esc(t) + '</span>'; }).join('');
      var camLabel = currentLang === 'ar' ? 'كاميرا ' : 'CAM ';
      var cam = '<span class="tool-chip cam">' + camLabel + String.fromCharCode(65 + (i % 4)) + '</span>';
      return ''
        + '<article class="work-card reveal-zoom" data-id="' + esc(p.id) + '" role="button" tabindex="0" aria-label="' + esc(L(p.title)) + '">'
        +   '<div class="work-thumb">'
        +     '<img src="' + esc(p.thumb) + '" alt="' + esc(L(p.title)) + '" width="1280" height="720" loading="lazy" decoding="async">'
        +     (p.videoUrl ? '<video class="work-preview" src="' + esc(p.videoUrl) + '" muted loop playsinline preload="none" aria-hidden="true"></video>' : '')
        +     '<div class="thumb-badges">'
        +       '<span class="badge" dir="ltr"><bdi dir="ltr">' + esc(p.aspectRatio) + '</bdi></span>'
        +       '<span class="badge badge--accent" dir="ltr"><bdi dir="ltr">' + esc(p.views) + '</bdi></span>'
        +     '</div>'
        +     '<div class="thumb-play"><span>' + icon('play') + '</span></div>'
        +   '</div>'
        +   '<div class="work-body">'
        +     '<div class="work-tag">' + esc(L(p.tag)) + '</div>'
        +     '<h3 class="work-title">' + esc(L(p.title)) + '</h3>'
        +     '<p class="work-desc">' + bidi(L(p.challenge)) + '</p>'
        +   '</div>'
        +   '<div class="work-foot">'
        +     '<div class="work-tools">' + tools + cam + '</div>'
        +     '<span class="work-watch">' + esc(L(S.work.card_watch)) + ' ' + icon('arrowUpRight') + '</span>'
        +   '</div>'
        + '</article>';
    }).join('');

    $$('.work-card', grid).forEach(function (card) {
      card.addEventListener('click', function () { openProjectModal(card.dataset.id); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(card.dataset.id); }
      });
      var preview = card.querySelector('.work-preview');
      if (preview && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        card.addEventListener('mouseenter', function () { preview.play().catch(function () {}); card.classList.add('is-previewing'); });
        card.addEventListener('mouseleave', function () { preview.pause(); card.classList.remove('is-previewing'); });
        card.addEventListener('focus', function () { preview.play().catch(function () {}); card.classList.add('is-previewing'); });
        card.addEventListener('blur', function () { preview.pause(); card.classList.remove('is-previewing'); });
      }
    });
    observeReveals();
    initTilt();
  }

  /* ------------------------- الخدمات ------------------------- */
  function renderServices() {
    var items = S.services.items.map(function (it) {
      var feats = it.features.map(function (f) {
        return '<li>' + icon('check') + '<span>' + bidi(L(f)) + '</span></li>';
      }).join('');
      return ''
        + '<div class="svc-card reveal' + (it.popular ? ' svc-card--featured' : '') + '">'
        +   (it.popular ? '<span class="svc-flag">' + esc(L(S.services.popular)) + '</span>' : '')
        +   '<div class="svc-icon">' + icon(it.icon) + '</div>'
        +   '<div class="svc-num">' + esc(it.num) + ' / ' + esc(it.ratio) + '</div>'
        +   '<h3 class="svc-title">' + esc(L(it.title)) + '</h3>'
        +   '<p class="svc-desc">' + bidi(L(it.desc)) + '</p>'
        +   '<ul class="svc-feats">' + feats + '</ul>'
        +   '<a href="#contact" class="btn ' + (it.popular ? 'btn-primary' : 'btn-ghost') + '" data-type="' + esc(L(it.title)) + '">' + esc(L(S.services.cta)) + '</a>'
        + '</div>';
    }).join('');

    return ''
      + '<section class="section section--surface" id="services">'
      +   '<div class="container">'
      +     '<div class="section-head reveal">'
      +       '<p class="eyebrow">' + esc(L(S.services.eyebrow)) + '</p>'
      +       '<h2 class="section-title">' + esc(L(S.services.title)) + '</h2>'
      +       '<p class="section-sub">' + esc(L(S.services.subtitle)) + '</p>'
      +     '</div>'
      +     '<div class="svc-grid">' + items + '</div>'
      +   '</div>'
      + '</section>';
  }


  /* ------------------------- الأسعار حسب بلد الزائر ------------------------- */

  /* لغة ولهجة الزائر حسب بلده */
  function localeForCountry(cc) {
    cc = String(cc || '').toUpperCase();
    if (cc === 'EG') return { lang: 'ar', dialect: 'eg' };
    var gulf = ['SA', 'AE', 'KW', 'QA', 'OM', 'BH'];
    if (gulf.indexOf(cc) !== -1) return { lang: 'ar', dialect: 'gulf' };
    var arab = ['JO', 'LB', 'SY', 'IQ', 'PS', 'YE', 'LY', 'TN', 'DZ', 'MA', 'MR', 'SD', 'SO', 'DJ', 'KM'];
    if (arab.indexOf(cc) !== -1) return { lang: 'ar', dialect: 'fusha' };
    return { lang: 'en', dialect: 'eg' };
  }

  /* فولباك لو كشف البلد فشل: لغة المتصفح */
  function localeForBrowserLang() {
    var bl = String((navigator && navigator.language) || '').toLowerCase();
    if (bl.indexOf('ar') !== 0) return { lang: 'en', dialect: 'eg' };
    if (bl === 'ar-eg') return { lang: 'ar', dialect: 'eg' };
    var gulfLangs = ['ar-sa', 'ar-ae', 'ar-kw', 'ar-qa', 'ar-om', 'ar-bh'];
    if (gulfLangs.indexOf(bl) !== -1) return { lang: 'ar', dialect: 'gulf' };
    return { lang: 'ar', dialect: 'fusha' };
  }

  function rerenderForLang() {
    var y = window.scrollY || 0;
    renderAll();
    window.scrollTo(0, y);
    var vm = location.hash.match(/^#v=([\w-]+)$/);
    if (vm && $('#videoModal') && !$('#videoModal').classList.contains('is-open')) openProjectModal(vm[1]);
    buildStylePop();
  }

  /* تطبيق لغة/لهجة البلد — اختيار الزائر اليدوي يفضل دايمًا */
  function applyLocale(loc, rerender) {
    if (langManual) {
      if (currentLang === 'ar' && loc.lang === 'ar') currentDialect = loc.dialect;
      return;
    }
    var changed = currentLang !== loc.lang || (loc.lang === 'ar' && currentDialect !== loc.dialect);
    currentLang = loc.lang;
    if (loc.lang === 'ar') currentDialect = loc.dialect;
    if (changed && rerender) rerenderForLang();
  }

  /* تحويل كود البلد لمنطقة تسعير */
  function regionForCountry(cc) {
    cc = String(cc || '').toUpperCase();
    if (cc === 'EG') return 'EG';
    if (cc === 'SA') return 'SA';
    if (cc === 'AE') return 'AE';
    if (cc === 'KW' || cc === 'QA') return 'KWQA';
    var eu = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','NO','CH','IS','LI'];
    if (eu.indexOf(cc) !== -1) return 'EU';
    var arab = ['JO','LB','SY','IQ','PS','YE','OM','BH','LY','TN','DZ','MA','MR','SD','SO','DJ','KM'];
    if (arab.indexOf(cc) !== -1) return 'ARAB';
    return 'INTL'; /* أمريكا وبريطانيا وأي بلد تاني */
  }

  function pricingData() {
    var regions = (S.pricing && S.pricing.regions) || {};
    return regions[pricingRegion] || regions.INTL || { currency: 'USD', prices: [] };
  }

  function fmtPrice(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function pricingWaLink(pkg, price, currencyLabel) {
    var name = L(pkg.title);
    var text = currentLang === 'ar'
      ? A('أهلًا محمد، عايز باقة «', 'هلا محمد، أبغى باقة «', 'مرحبًا محمد، أريد باقة «') + name + '» (يبدأ من ' + fmtPrice(price) + ' ' + currencyLabel + '). ' + A('دي تفاصيل المشروع:', 'هذي تفاصيل المشروع:', 'هذه تفاصيل المشروع:')
      : 'Hi Mohamed, I would like the "' + name + '" package (starting from ' + fmtPrice(price) + ' ' + currencyLabel + '). Here are the project details:';
    return 'https://wa.me/' + S.contact.whatsapp_number + '?text=' + encodeURIComponent(text);
  }

  function renderPricing() {
    if (!S.pricing) return '';
    var P = S.pricing;
    var data = pricingData();
    var curLabel = L(P.currencies[data.currency]) || data.currency;

    var cards = P.packages.map(function (pkg, i) {
      var price = data.prices[i];
      var feats = pkg.features.map(function (f) {
        return '<li>' + icon('check') + '<span>' + bidi(L(f)) + '</span></li>';
      }).join('');
      return ''
        + '<div class="price-card reveal' + (pkg.featured ? ' price-card--featured' : '') + '">'
        +   (pkg.featured ? '<span class="svc-flag">' + esc(L(P.popular)) + '</span>' : '')
        +   '<h3 class="price-title">' + esc(L(pkg.title)) + '</h3>'
        +   '<p class="price-unit">' + esc(L(pkg.unit)) + '</p>'
        +   (pkg.audience ? '<p class="price-audience">' + bidi(L(pkg.audience)) + '</p>' : '')
        +   '<p class="price-line"><span class="price-from">' + esc(L(P.from)) + '</span>'
        +     '<span class="price-amount' + (pricingResolved ? '' : ' price-amount--pending') + '" data-price-idx="' + i + '" aria-label="' + (pricingResolved ? fmtPrice(price) : (currentLang === 'ar' ? 'جاري تحديد العملة' : 'Detecting currency')) + '">' + (pricingResolved ? fmtPrice(price) : '···') + '</span>'
        +     '<span class="price-currency" data-price-currency>' + (pricingResolved ? esc(curLabel) : '') + '</span></p>'
        +   (pkg.id === 'monthly' ? '<p class="price-monthly-note" data-monthly-note></p>' : '')
        +   '<ul class="svc-feats price-feats">' + feats + '</ul>'
        +   (pkg.meta ? '<p class="price-meta">' + pkg.meta.map(function(m){return '<span>'+bidi(L(m))+'</span>';}).join('') + '</p>' : '')
        +   '<a class="btn ' + (pkg.featured ? 'btn-primary' : 'btn-whatsapp') + ' price-cta" data-price-cta="' + i + '" href="'
        +     esc(pricingWaLink(pkg, price, curLabel)) + '" target="_blank" rel="noopener noreferrer">'
        +     icon('whatsapp') + '<span>' + esc(L(P.cta)) + '</span></a>'
        + '</div>';
    }).join('');

    return ''
      + '<section class="section" id="pricing">'
      +   '<div class="container">'
      +     '<div class="section-head reveal">'
      +       '<p class="eyebrow">' + esc(L(P.eyebrow)) + '</p>'
      +       '<h2 class="section-title">' + esc(L(P.title)) + '</h2>'
      +       '<p class="section-sub">' + esc(L(P.subtitle)) + '</p>'
      +     '</div>'
      +     '<div class="price-grid">' + cards + '</div>'
      +     (P.raises ? '<div class="price-raises reveal"><h3>' + esc(L(P.raises_title)) + '</h3><ul>' + P.raises.map(function(r){return '<li>'+icon('check')+'<span>'+bidi(L(r))+'</span></li>';}).join('') + '</ul></div>' : '')
      +     '<p class="price-terms reveal">' + icon('info') + '<span>' + bidi(L(P.terms)) + '</span></p>'
      +     (P.addons ? '<p class="price-terms price-addons reveal">' + icon('info') + '<span>' + bidi(L(P.addons)) + '</span></p>' : '')
      +   '</div>'
      + '</section>';
  }

  /* تحديث الأسعار والروابط في مكانها من غير إعادة رندر الصفحة */
  function updatePricingUI() {
    if (!S.pricing) return;
    var data = pricingData();
    var curLabel = L(S.pricing.currencies[data.currency]) || data.currency;
    pricingResolved = true;
    $$('[data-price-idx]').forEach(function (el) {
      el.textContent = fmtPrice(data.prices[Number(el.dataset.priceIdx)]);
      el.classList.remove('price-amount--pending');
      el.removeAttribute('aria-label');
    });
    $$('[data-price-currency]').forEach(function (el) { el.textContent = curLabel; });
    $$('[data-price-cta]').forEach(function (el) {
      var i = Number(el.dataset.priceCta);
      el.href = pricingWaLink(S.pricing.packages[i], data.prices[i], curLabel);
    });
    $$('[data-hero-price]').forEach(function (el) { el.textContent = fmtPrice(data.prices[1]) + ' ' + curLabel; });
    $$('[data-monthly-note]').forEach(function (el) {
      var per = Math.round(data.prices[3] / 12);
      var save = Math.round((1 - per / data.prices[1]) * 100);
      el.textContent = L(S.pricing.monthly_note).replace('{per}', fmtPrice(per)).replace('{currency}', curLabel).replace('{pro}', fmtPrice(data.prices[1])).replace('{save}', save);
    });
  }

  function setPricingRegion(region) {
    if (!S.pricing || !S.pricing.regions[region]) return;
    pricingRegion = region;
    updatePricingUI();
  }

  /* كشف بلد الزائر من الـIP — مهلة قصيرة وفولباك للدولار الافتراضي */
  function detectGeoPricing() {
    if (!S.pricing) return;
    var cached = null;
    try { cached = sessionStorage.getItem('nabhan-geo-country'); } catch (e) {}
    if (cached) { geoCountry = String(cached).toUpperCase(); setPricingRegion(regionForCountry(geoCountry)); return; }
    if (!window.fetch) { updatePricingUI(); applyLocale(localeForBrowserLang(), true); return; }

    var sources = [
      { url: 'https://ipapi.co/json/', pick: function (d) { return d && d.country_code; } },
      { url: 'https://ipwho.is/', pick: function (d) { return d && d.success !== false && d.country_code; } }
    ];

    (function trySource(i) {
      if (i >= sources.length) { updatePricingUI(); applyLocale(localeForBrowserLang(), true); return; } /* فشل الكل: أسعار INTL بالدولار ولغة من المتصفح */
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 2500) : null;
      fetch(sources[i].url, ctrl ? { signal: ctrl.signal } : undefined)
        .then(function (r) { if (!r.ok) throw new Error('geo'); return r.json(); })
        .then(function (d) {
          if (timer) clearTimeout(timer);
          var cc = sources[i].pick(d);
          if (!cc) throw new Error('geo');
          geoCountry = String(cc).toUpperCase();
          try { sessionStorage.setItem('nabhan-geo-country', geoCountry); } catch (e) {}
          setPricingRegion(regionForCountry(geoCountry));
          applyLocale(localeForCountry(geoCountry), true);
        })
        .catch(function () {
          if (timer) clearTimeout(timer);
          trySource(i + 1);
        });
    })(0);
  }

  function initPricing() {
    detectGeoPricing();
  }

  /* أيقونات تطبيقات مرسومة SVG/CSS بشكل قريب من الأيقونات الحقيقية */
  function toolIcon(t) {
    var key = (t.name || t.abbr || '').toLowerCase();
    if (key.indexOf('after effects') > -1) {
      return '<div class="tool-logo tool-logo--ae" aria-hidden="true"><span>Ae</span></div>';
    }
    if (key.indexOf('premiere') > -1) {
      return '<div class="tool-logo tool-logo--pr" aria-hidden="true"><span>Pr</span></div>';
    }
    if (key.indexOf('capcut') > -1) {
      return '<div class="tool-logo tool-logo--img" aria-hidden="true"><img src="assets/img/tool-capcut.png" alt="" loading="lazy"></div>';
    }
    if (key.indexOf('davinci') > -1) {
      return '<div class="tool-logo tool-logo--img" aria-hidden="true"><img src="assets/img/tool-davinci.png" alt="" loading="lazy"></div>';
    }
    return '<div class="tool-logo tool-logo--sfx" aria-hidden="true">'
      + '<svg viewBox="0 0 48 48" focusable="false">'
      + '<path d="M8 24h3M15 17v14M21 11v26M27 16v16M33 20v8M39 24h2" fill="none" stroke="#fbbf24" stroke-width="4.4" stroke-linecap="round"/>'
      + '</svg></div>';
  }

  /* ------------------------- الأدوات وخطوات العمل ------------------------- */
  function renderArsenal() {
    var tools = S.tools.items.map(function (t) {
      return ''
        + '<div class="tool-card reveal-left">'
        +   '<div class="tool-top">'
        +     toolIcon(t)
        +     (t.badge ? '<span class="tool-badge">' + esc(t.badge) + '</span>' : '')
        +   '</div>'
        +   '<h3 class="tool-name">' + esc(t.name) + '</h3>'
        +   '<p class="tool-desc">' + bidi(L(t.desc)) + '</p>'
        + '</div>';
    }).join('');

    var steps = S.workflow.steps.map(function (st) {
      return ''
        + '<div class="wf-step reveal">'
        +   '<span class="wf-num">' + esc(st.num) + '</span>'
        +   '<h3 class="wf-title">' + esc(L(st.title)) + '</h3>'
        +   '<p class="wf-desc">' + bidi(L(st.desc)) + '</p>'
        + '</div>';
    }).join('');

    return ''
      + '<section class="section" id="arsenal">'
      +   '<div class="container">'
      +     '<div class="section-head section-head--split reveal">'
      +       '<div>'
      +         '<p class="eyebrow">' + esc(L(S.tools.eyebrow)) + '</p>'
      +         '<h2 class="section-title">' + esc(L(S.tools.title)) + '</h2>'
      +       '</div>'
      +       '<p class="section-sub">' + esc(L(S.tools.subtitle)) + '</p>'
      +     '</div>'
      +     '<div class="arsenal-tools">' + tools + '</div>'
      +     '<div class="section-head reveal">'
      +       '<p class="eyebrow">' + esc(L(S.workflow.eyebrow)) + '</p>'
      +       '<h2 class="section-title">' + esc(L(S.workflow.title)) + '</h2>'
      +     '</div>'
      +     '<div class="wf-grid">' + steps + '</div>'
      +   '</div>'
      + '</section>';
  }

  /* سطر صغير: اسم البراند + الاسم الحقيقي */
  function nameLine() {
    var real = S.meta.real_name;
    if (!real) return '';
    return '<p class="name-line"><strong>' + esc(L(S.meta.brand)) + '</strong><span>' + esc(real) + '</span></p>';
  }

  /* ------------------------- نبذة ------------------------- */
  function renderAbout() {
    var a = S.about;
    if (!a) return '';
    var bio = (a.bio || []).map(function (p) { return '<p class="about-p">' + bidi(L(p)) + '</p>'; }).join('');
    var points = (a.points || []).map(function (p) {
      return '<li>' + icon('check') + '<span>' + bidi(L(p)) + '</span></li>';
    }).join('');
    return ''
      + '<section class="section section--surface" id="about">'
      +   '<div class="container about-grid">'
      +     '<div class="reveal">'
      +       '<p class="eyebrow">' + esc(L(a.eyebrow)) + '</p>'
      +       nameLine()
      +       '<h2 class="section-title">' + esc(L(a.title)) + '</h2>'
      +       '<p class="section-sub">' + esc(L(a.subtitle)) + '</p>'
      +       '<a href="#contact" class="btn btn-primary">' + esc(L(a.cta)) + '</a>'
      +     '</div>'
      +     '<div class="reveal-zoom">'
      +       bio
      +       '<ul class="about-points">' + points + '</ul>'
      +     '</div>'
      +   '</div>'
      + '</section>';
  }


  /* ------------------------- أسئلة شائعة ------------------------- */
  function renderFaq() {
    if (!S.faq) return '';
    var items = S.faq.items.map(function (it) {
      return '<details class="faq-item reveal"><summary>' + esc(L(it.q)) + '<span class="faq-plus" aria-hidden="true">+</span></summary>'
        + '<p>' + bidi(L(it.a)) + '</p></details>';
    }).join('');
    return '<section class="section" id="faq"><div class="container">'
      + '<div class="section-head reveal"><p class="eyebrow">' + esc(L(S.faq.eyebrow)) + '</p>'
      + '<h2 class="section-title">' + esc(L(S.faq.title)) + '</h2>'
      + '<p class="section-sub">' + esc(L(S.faq.subtitle)) + '</p></div>'
      + '<div class="faq-list">' + items + '</div></div></section>';
  }

  /* ------------------------- التواصل ------------------------- */
  function renderContact() {
    var f = S.contact.form;
    var types = f.types.map(function (t) {
      return '<option value="' + esc(L(t)) + '">' + esc(L(t)) + '</option>';
    }).join('');
    /* موعد التسليم: اختيارات سريعة + تاريخ محدد اختياري (حد أدنى: النهارده بتوقيت الزائر) */
    var deadlineOptions = (f.deadline_options && f.deadline_options.length) ? f.deadline_options : [
      { value: '48h', ar: 'خلال 48 ساعة', en: 'Within 48 hours' },
      { value: 'week', ar: 'خلال أسبوع', en: 'Within a week' },
      { value: 'flexible', ar: 'مرن — مش مستعجل', en: 'Flexible — no rush' }
    ];
    var deadlineChips = deadlineOptions.map(function (o) {
      return '<button class="deadline-chip" type="button" data-deadline="' + esc(o.value) + '" aria-pressed="false">' + esc(L(o)) + '</button>';
    }).join('');
    var nowD = new Date();
    var todayIso = nowD.getFullYear() + '-' + String(nowD.getMonth() + 1).padStart(2, '0') + '-' + String(nowD.getDate()).padStart(2, '0');
    var deadlineHint = f.deadline_hint ? L(f.deadline_hint)
      : (currentLang === 'ar' ? 'اختار الأقرب لاحتياجك، أو حدّد تاريخًا معينًا لو عندك موعد ثابت.' : "Pick what's closest, or choose a specific date if you have one.");
    var deadlineDateLabel = f.deadline_date_label ? L(f.deadline_date_label)
      : (currentLang === 'ar' ? 'أو تاريخ محدد (اختياري)' : 'Or a specific date (optional)');
    var deadlineClear = f.deadline_clear ? L(f.deadline_clear)
      : (currentLang === 'ar' ? 'مسح الاختيار' : 'Clear');

    var socials = (S.contact.socials || []).filter(function (s) {
      return s && s.url;
    }).map(function (s) {
      return '<a class="social-link" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + icon(s.icon) + '</a>';
    }).join('');

    return ''
      + '<section class="section section--surface" id="contact">'
      +   '<div class="contact-wave" aria-hidden="true">' + waveformBars(44) + '</div>'
      +   '<div class="container">'
      +     '<div class="section-head reveal">'
      +       '<p class="eyebrow">' + esc(L(S.contact.eyebrow)) + '</p>'
      +       '<h2 class="section-title">' + esc(L(S.contact.title)) + '</h2>'
      +       '<p class="section-sub">' + esc(L(S.contact.subtitle)) + '</p>'
      +     '</div>'
      +     '<div class="contact-grid">'
      +       '<div class="reveal">'
      +         '<div class="contact-channels">'
      +           '<a class="channel" href="https://wa.me/' + esc(S.contact.whatsapp_number) + '" target="_blank" rel="noopener noreferrer">'
      +             '<span class="channel-main">'
      +               '<span class="channel-icon">' + icon('whatsapp') + '</span>'
      +               '<span><span class="channel-label">' + esc(L(S.contact.whatsapp_label)) + '</span><br>'
      +               '<span class="channel-value" dir="ltr">' + esc(S.contact.whatsapp_display) + '</span></span>'
      +             '</span>'
      +             ' ' + icon('arrowUpRight')
      +           '</a>'
      +           '<button class="channel" id="emailChannel" type="button" style="width:100%;text-align:start;font:inherit;color:inherit;background:var(--surface);cursor:pointer">'
      +             '<span class="channel-main">'
      +               '<span class="channel-icon channel-icon--mail">' + icon('mail') + '</span>'
      +               '<span><span class="channel-label">' + esc(L(S.contact.email_label)) + '</span><br>'
      +               '<span class="channel-value" id="emailText" dir="ltr">' + esc(S.contact.email) + '</span></span>'
      +             '</span>'
      +             '<span class="copy-btn" id="copyBadge">' + (currentLang === 'ar' ? 'نسخ' : 'COPY') + '</span>'
      +           '</button>'
      +         '</div>'
      +         '<div class="socials">'
      +           '<div class="socials-label">' + esc(L(S.contact.socials_label)) + '</div>'
      +           '<div class="socials-row">' + socials + '</div>'
      +         '</div>'
      +       '</div>'
      +       '<div class="form-card reveal-zoom">'
      +         '<form id="inquiryForm" novalidate>'
      +           '<div class="form-grid">'
      +             '<div class="form-field"><label class="form-label" for="fName">' + esc(L(f.name_label)) + '</label>'
      +               '<input class="form-input" id="fName" type="text" required placeholder="' + (currentLang === 'ar' ? 'مثال: براند ملابس / عيادة أسنان' : 'e.g. Fashion brand / Dental clinic') + '"></div>'
      +             '<div class="form-field"><label class="form-label" for="fContact">' + esc(L(f.email_label)) + '</label>'
      +               '<input class="form-input" id="fContact" type="text" required dir="ltr" placeholder="name@email.com / +20 1xx xxx xxxx"><p class="form-error" id="fContactError" hidden></p></div>'
      +             '<div class="form-field"><label class="form-label" for="fType">' + esc(L(f.type_label)) + '</label>'
      +               '<select class="form-select" id="fType">' + types + '</select></div>'
      +             '<div class="form-field"><label class="form-label" for="fRef">' + esc(L(f.ref_label)) + '</label>'
      +               '<input class="form-input" id="fRef" type="url" dir="ltr" placeholder="https://drive.google.com/..."></div>'
      +             '<details class="form-optional form-field--full"><summary>' + (currentLang === 'ar' ? 'تفاصيل إضافية (اختياري)' : 'More details (optional)') + '</summary><div class="form-optional-grid">'
+             '<div class="form-field"><label class="form-label" for="fGoal">' + esc(L(f.goal_label)) + '</label><input class="form-input" id="fGoal" type="text" placeholder="' + esc(L(f.goal_placeholder)) + '"></div>'
+             '<div class="form-field"><label class="form-label" for="fClips">' + esc(L(f.clips_label)) + '</label><input class="form-input" id="fClips" type="text" placeholder="' + esc(L(f.clips_placeholder)) + '"></div>'
+             '<div class="form-field"><label class="form-label" for="fCaption">' + esc(L(f.caption_label)) + '</label><select class="form-select" id="fCaption">' + (f.caption_options||[]).map(function(o){return '<option value="'+esc(L(o))+'">'+esc(L(o))+'</option>';}).join('') + '</select></div>'
+             '<div class="form-field"><label class="form-label" for="fRatio">' + esc(L(f.ratio_label)) + '</label><select class="form-select" id="fRatio">' + (f.ratio_options||[]).map(function(o){return '<option value="'+esc(L(o))+'">'+esc(L(o))+'</option>';}).join('') + '</select></div>'
+             '<div class="form-field"><label class="form-label" for="fBudget">' + esc(L(f.budget_label)) + '</label>'
      +               '<input class="form-input" id="fBudget" type="text" inputmode="decimal" placeholder="' + esc(L(f.budget_placeholder)) + '"></div></div></details>'
      +             '<div class="form-field form-field--full deadline-field">'
      +               '<span class="form-label" id="fDeadlineLabel">' + esc(L(f.deadline_label)) + '</span>'
      +               '<p class="deadline-hint" id="fDeadlineHint">' + esc(deadlineHint) + '</p>'
      +               '<div class="deadline-chips" role="group" aria-labelledby="fDeadlineLabel" aria-describedby="fDeadlineHint">' + deadlineChips + '</div>'
      +               '<div class="deadline-date-row">'
      +                 '<label class="deadline-date-label" for="fDeadline">' + esc(deadlineDateLabel) + '</label>'
      +                 '<input class="form-input deadline-date" id="fDeadline" type="date" min="' + todayIso + '" aria-describedby="fDeadlineHint">'
      +                 '<button class="deadline-clear" id="fDeadlineClear" type="button" hidden>' + esc(deadlineClear) + '</button>'
      +               '</div>'
      +             '</div>'
      +             '<div class="form-field form-field--full"><label class="form-label" for="fMsg">' + esc(L(f.msg_label)) + '</label>'
      +               '<textarea class="form-textarea" id="fMsg" required placeholder="' + (currentLang === 'ar' ? A('اكتب فكرة الفيديو، الستايل اللي عايزه، وأي ريفرانس قريب من ذوقك…', 'اكتب فكرة الفيديو، الستايل اللي تبغاه، وأي ريفرانس قريب من ذوقك…', 'اكتب فكرة الفيديو، والأسلوب الذي تريده، وأي مرجع قريب من ذوقك…') : 'Describe the idea, style you want, and any reference…') + '"></textarea></div>'
      +           '</div>'
      +           '<div class="form-actions"><button class="btn btn-primary" type="submit">' + esc(L(f.submit)) + '</button>'
      +             (f.submit_note ? '<p class="form-note">' + esc(L(f.submit_note)) + '</p>' : '')
      +           '</div>'
      +         '</form>'
      +         '<div class="form-success" id="formSuccess" hidden>'
      +           '<div class="form-success-icon">' + icon('checkCircle') + '</div>'
      +           '<h3>' + esc(L(f.ok_title)) + '</h3>'
      +           '<p>' + esc(L(f.ok_desc)) + '</p>'
      +           '<button class="btn btn-ghost btn-sm" id="formReset" type="button">' + esc(L(f.reset)) + '</button>'
      +         '</div>'
      +       '</div>'
      +     '</div>'
      +   '</div>'
      + '</section>';
  }

  /* ------------------------- الفوتر ------------------------- */
  function renderFooter() {
    var brand = L(S.meta.brand) || S.meta.brand;
    var legal = (S.legal && S.legal.privacy)
      ? '<a class="footer-legal" href="' + esc(S.legal.privacy) + '">' + esc(L(S.legal.privacy_label)) + '</a>'
      : '';
    var footerNav = [
      { href: '#work', label: L(S.nav.work) }, { href: '#services', label: L(S.nav.services) },
      { href: '#pricing', label: L(S.nav.pricing) }, { href: '#faq', label: L(S.nav.faq) },
      { href: '#contact', label: L(S.nav.contact) }
    ].map(function (l) { return '<a href="' + l.href + '">' + esc(l.label) + '</a>'; }).join('');
    var footerSocials = (S.contact.socials || []).filter(function (x) { return x && x.url; })
      .map(function (x) { return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(x.label) + '">' + icon(x.icon) + '</a>'; }).join('');
    $('#siteFooter').innerHTML = ''
      + '<div class="container footer-inner">'
      +   '<div class="footer-brand">' + esc(brand)
      +     (S.meta.real_name ? '<span class="footer-name">' + esc(S.meta.real_name) + '</span>' : '')
      +     '<span class="footer-sep">|</span>'
      +     '<span class="footer-copy">' + esc(L(S.footer.copy)) + '</span>' + legal + '</div>'
      +   '<nav class="footer-nav" aria-label="Footer">' + footerNav + '</nav>'
      +   '<div class="footer-contact">'
      +     '<a class="footer-wa" href="https://wa.me/' + esc(S.contact.whatsapp_number) + '" target="_blank" rel="noopener noreferrer">' + icon('whatsapp') + '<span dir="ltr">' + esc(S.contact.whatsapp_display) + '</span></a>'
      +     '<a class="footer-mail" href="mailto:' + esc(S.contact.email) + '">' + icon('mail') + '<span dir="ltr">' + esc(S.contact.email) + '</span></a>'
      +     '<span class="footer-socials">' + footerSocials + '</span>'
      +   '</div>'
      +   '<div class="footer-tag">' + esc(L(S.footer.tag)) + '</div>'
      + '</div>';
  }

  /* ------------------------- المودال ------------------------- */
  function renderModal() {
    stopModalMedia();
    $('#modalRoot').innerHTML = ''
      + '<div class="modal" id="videoModal" role="dialog" aria-modal="true">'
      +   '<div class="modal-box">'
      +     '<div class="modal-head">'
      +       '<div class="modal-title-wrap">'
      +         '<span class="badge badge--accent" id="modalRatio">16:9</span>'
      +         '<h3 class="modal-title" id="modalTitle"></h3>'
      +         '<span class="modal-tag" id="modalTag"></span>'
      +       '</div>'
      +       '<span class="timecode" id="modalTimecode" dir="ltr"><span class="rec"></span><bdi dir="ltr" id="modalTcVal">00:00:00:00</bdi></span>'
      +       '<button class="modal-close" id="modalClose" type="button" aria-label="Close">' + icon('close') + '</button>'
      +     '</div>'
      +     '<div class="modal-stage" id="modalStage"></div>'
      +     '<div class="modal-clips" id="modalClips" hidden></div>'
      +     '<div class="modal-breakdown" id="modalBreakdown">'
      +       '<div><h4 id="mbChallengeH"></h4><p id="mbChallenge"></p></div>'
      +       '<div><h4 id="mbH"></h4><p id="mbTech"></p></div>'
      +       '<div class="is-result"><h4 id="mbResultH"></h4><p id="mbResult"></p></div>'
      +     '</div>'
      +     '<div class="modal-actions"><a class="btn btn-whatsapp" id="modalWa" href="#" target="_blank" rel="noopener noreferrer">' + icon('whatsapp') + '<span id="modalWaText"></span></a></div>'
      +   '</div>'
      + '</div>';

    $('#modalClose').addEventListener('click', closeModal);
    $('#videoModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
    $('#videoModal').addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var focusables = $$('a[href], button:not([disabled]), video[controls], iframe, [tabindex]:not([tabindex="-1"])', this)
        .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    var syncModalTc = function () {
      var v = $('#modalStage video');
      var tc = $('#modalTcVal');
      if (v && tc) tc.textContent = fmtTime(v.currentTime) + (isFinite(v.duration) && v.duration ? ' / ' + fmtTime(v.duration) : '');
    };
    ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked', 'play'].forEach(function (ev) {
      $('#modalStage').addEventListener(ev, syncModalTc, true);
    });
    (function modalTcLoop() {
      var v = $('#modalStage video');
      if (v && !v.paused) syncModalTc();
      requestAnimationFrame(modalTcLoop);
    })();

    /* منع حفظ الفيديو بالزر الأيمن أو السحب */
    $('#modalStage').addEventListener('contextmenu', function (e) { e.preventDefault(); });
    $('#modalStage').addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  function fillModalLabels() {
    $('#mbChallengeH').textContent = currentLang === 'ar' ? '01 / التحدي' : '01 / THE CHALLENGE';
    $('#mbH').textContent = currentLang === 'ar' ? '02 / أسلوب التنفيذ' : '02 / EDITING TECHNIQUE';
    $('#mbResultH').textContent = currentLang === 'ar' ? '03 / النتائج' : '03 / IMPACT & RESULTS';
  }

  /* فيديو بيتحمّل كـ Blob (مش رابط مباشر في الصفحة) ومن غير زرار تحميل */
  function makeVideo(src, poster) {
    var v = document.createElement('video');
    v.setAttribute('controls', '');
    v.setAttribute('autoplay', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.setAttribute('controlslist', 'nodownload');
    v.controls = true;
    v.volume = 0.65;
    v.muted = !soundOn; /* لا صوت تلقائيًا لو صوت الموقع مقفول — المستخدم يقدر يفتحه من الكنترولز */
    if (v.muted) v.setAttribute('muted', '');
    v.setAttribute('disablepictureinpicture', '');
    v.setAttribute('preload', 'metadata');
    v.setAttribute('crossorigin', 'anonymous');
    v.poster = poster || '';
    v.dataset.src = src;
    v._disposed = false;
    v._objectUrl = '';

    fetch(src)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.blob();
      })
      .then(function (b) {
        if (v._disposed) return;
        v._objectUrl = URL.createObjectURL(b);
        v.src = v._objectUrl;
        v.load();
        v.play().catch(function () {});
      })
      .catch(function () {
        if (!v._disposed) v.src = src;
      });
    return v;
  }

  function embedSrc(src) {
    if (soundOn) return src;
    var sep = src.indexOf('?') > -1 ? '&' : '?';
    if (/youtube|youtu\.be/.test(src)) return src + sep + 'mute=1';
    if (/vimeo/.test(src)) return src + sep + 'muted=1';
    return src;
  }

  function stopModalMedia() {
    var stage = $('#modalStage');
    if (!stage) return;

    $$('video', stage).forEach(function (v) {
      v._disposed = true;
      v.pause();
      if (v._objectUrl) {
        URL.revokeObjectURL(v._objectUrl);
        v._objectUrl = '';
      }
      v.removeAttribute('src');
      v.load();
    });

    $$('iframe', stage).forEach(function (frame) {
      frame.src = 'about:blank';
    });
  }

  function showModalMediaError(stage, isShowreel) {
    if (!stage) return;
    stopModalMedia();
    stage.innerHTML = '<div class="modal-empty">' + icon('info') + '<span>'
      + (currentLang === 'ar'
        ? (isShowreel ? A('الشوريل غير متاح حاليًا — ابعتلي لو عايز تضيف فيديو جديد.', 'الشوريل غير متاح حاليًا — ارسِل لي لو تبغى تضيف فيديو جديد.', 'العرض غير متاح حاليًا — راسلني إن أردت إضافة فيديو جديد.') : A('الفيديو غير متاح حاليًا — جرّب مرة تانية بعد شوية.', 'الفيديو غير متاح حاليًا — جرّب مرة ثانية بعد شوي.', 'الفيديو غير متاح حاليًا — حاول مرة أخرى بعد قليل.'))
        : (isShowreel ? 'The showreel is not available right now.' : 'This video is not available right now.'))
      + '</span></div>';
  }

  var currentProjectId = null;
  var lastFocusedEl = null;

  function setModalWhatsApp(title) {
    var a = $('#modalWa');
    var t = $('#modalWaText');
    if (!a || !t) return;
    var msg = currentLang === 'ar'
      ? A('أهلًا محمد، شفت مشروع «', 'هلا محمد، شفت مشروع «', 'مرحبًا محمد، شاهدت مشروع «') + title + A('» وعايز أعمل مشروع شبهه. دي التفاصيل:', '» وأبغى أسوي مشروع مثله. هذي التفاصيل:', '» وأريد تنفيذ مشروع مشابه. هذه التفاصيل:')
      : 'Hi Mohamed, I saw the "' + title + '" project and would like something similar. Here are the details:';
    a.href = 'https://wa.me/' + S.contact.whatsapp_number + '?text=' + encodeURIComponent(msg);
    t.textContent = currentLang === 'ar' ? A('عايز مشروع شبه ده؟ كلمني واتساب', 'تبغى مشروع مثل هذا؟ كلمني واتساب', 'هل تريد مشروعًا مشابهًا؟ راسلني على واتساب') : 'Want a similar project? Chat on WhatsApp';
  }

  /* كل مشروع ممكن يكون فيه أكتر من فيديو (الفيديو الأساسي + extra) */
  function buildClips(p) {
    var clips = [{
      src: p.videoUrl,
      poster: p.thumb || '',
      ratio: p.aspectRatio,
      title: L(p.title),
      tag: L(p.tag),
      short: L(p.short) || L(p.title),
      breakdown: true
    }];
    (p.extra || []).forEach(function (c) {
      clips.push({
        src: c.videoUrl,
        poster: c.thumb || p.thumb || '',
        ratio: c.aspectRatio || p.aspectRatio,
        title: L(c.title),
        tag: L(c.tag),
        short: L(c.short) || L(c.title),
        breakdown: false
      });
    });
    return clips;
  }

  function openProjectModal(id) {
    var p = S.work.projects.find(function (x) { return x.id === id; });
    if (!p) return;
    currentProjectId = id;
    try { history.replaceState(null, '', '#v=' + id); } catch (e) {}

    var stage = $('#modalStage');
    var chipsWrap = $('#modalClips');
    var clipIndex = 0;
    var clips = buildClips(p);

    function paintChips() {
      if (!chipsWrap) return;
      if (clips.length < 2) { chipsWrap.innerHTML = ''; chipsWrap.hidden = true; return; }
      chipsWrap.hidden = false;
      chipsWrap.innerHTML = clips.map(function (c, i) {
        return '<button type="button" class="clip-chip' + (i === clipIndex ? ' is-active' : '')
          + '" data-i="' + i + '">' + icon('video') + '<span>' + esc(c.short) + '</span></button>';
      }).join('');
      $$('.clip-chip', chipsWrap).forEach(function (b) {
        b.addEventListener('click', function () { setClip(+b.dataset.i); });
      });
    }

    function setClip(i) {
      var c = clips[i];
      clipIndex = i;

      $('#modalTitle').textContent = c.title;
      setModalWhatsApp(c.title);
      $('#modalRatio').textContent = c.ratio;
      var tagEl = $('#modalTag');
      if (tagEl) tagEl.textContent = c.tag || '';

      var bd = $('#modalBreakdown');
      if (bd) {
        bd.style.display = c.breakdown ? '' : 'none';
        if (c.breakdown) {
          $('#mbChallenge').innerHTML = bidi(L(p.challenge));
          $('#mbTech').innerHTML = bidi(L(p.technique));
          $('#mbResult').innerHTML = bidi(L(p.result));
        }
      }

      $('#modalTcVal').textContent = '00:00:00:00';
      stage.classList.toggle('modal-stage--vertical', c.ratio === '9:16');
      stopModalMedia();

      if (c.src && p.isEmbed) {
        stage.innerHTML = '<iframe src="' + esc(embedSrc(c.src)) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
      } else if (c.src) {
        stage.innerHTML = '<div class="modal-loading" style="background-image:url(' + esc(c.poster || '') + ')"><span class="spinner"></span>'
          + '<span>' + (currentLang === 'ar' ? A('بيتم تحميل الفيديو…', 'جاري تحميل الفيديو…', 'جارٍ تحميل الفيديو…') : 'Loading video…') + '</span></div>';
        var v = makeVideo(c.src, c.poster);
        var hideLoading = function () {
          var l = stage.querySelector('.modal-loading');
          if (l) l.remove();
        };
        v.addEventListener('loadedmetadata', hideLoading);
        v.addEventListener('loadeddata', hideLoading);
        v.addEventListener('error', function () { showModalMediaError(stage, false); }, { once: true });
        stage.appendChild(v);
      } else {
        stage.innerHTML = '<div class="modal-empty">' + icon('video') + '<span>'
          + (currentLang === 'ar' ? A('مفيش فيديو مرفوع لهذا المشروع بعد', 'ما فيه فيديو مرفوع لهالمشروع للحين', 'لا يوجد فيديو مرفوع لهذا المشروع بعد') : 'No video attached to this project yet')
          + '</span></div>';
      }

      $$('.clip-chip', chipsWrap).forEach(function (b, k) {
        b.classList.toggle('is-active', k === i);
      });
      sfx.click();
    }

    paintChips();
    setClip(0);
    sfx.shutter();
    openModal();
  }

  function openShowreel() {
    $('#modalTitle').textContent = currentLang === 'ar' ? dialectText(S.showreel.title_ar) : S.showreel.title_en;
    setModalWhatsApp($('#modalTitle').textContent);
    $('#modalRatio').textContent = S.showreel.ratio || '9:16 • 1080p';
    $('#modalBreakdown').style.display = 'none';
    $('#modalTcVal').textContent = '00:00:00:00';

    var stage = $('#modalStage');
    stopModalMedia();
    stage.classList.toggle('modal-stage--vertical', /9\s*:\s*16/.test(S.showreel.ratio || ''));

    if (S.showreel.isEmbed && S.showreel.videoUrl) {
      stage.innerHTML = '<iframe src="' + esc(embedSrc(S.showreel.videoUrl)) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else if (S.showreel.videoUrl) {
      stage.innerHTML = '<div class="modal-loading" style="background-image:url(' + esc(c.poster || '') + ')"><span class="spinner"></span>'
        + '<span>' + (currentLang === 'ar' ? A('بيتم تحميل الفيديو…', 'جاري تحميل الفيديو…', 'جارٍ تحميل الفيديو…') : 'Loading video…') + '</span></div>';
      var sv = makeVideo(S.showreel.videoUrl, S.showreel.poster || '');
      var hideShowreelLoading = function () {
        var l = stage.querySelector('.modal-loading');
        if (l) l.remove();
      };
      sv.addEventListener('loadedmetadata', hideShowreelLoading);
      sv.addEventListener('loadeddata', hideShowreelLoading);
      sv.addEventListener('error', function () { showModalMediaError(stage, true); }, { once: true });
      stage.appendChild(sv);
    } else {
      stage.innerHTML = '<div class="modal-empty">' + icon('video') + '<span>' + (currentLang === 'ar' ? 'حط رابط الشوريل في ملف content.js' : 'Set your showreel URL in content.js') + '</span></div>';
    }
    sfx.clack();
    openModal();
  }

  function openModal() {
    var modal = $('#videoModal');
    if (!modal.classList.contains('is-open')) lastFocusedEl = document.activeElement;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    stopModalMedia();
    var stage = $('#modalStage');
    if (stage) stage.innerHTML = '';
    var modal = $('#videoModal');
    var wasOpen = modal && modal.classList.contains('is-open');
    if (modal) modal.classList.remove('is-open');
    document.body.style.overflow = '';
    currentProjectId = null;
    try { if (location.hash.indexOf('#v=') === 0) history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (wasOpen && lastFocusedEl && lastFocusedEl.isConnected && lastFocusedEl.focus) lastFocusedEl.focus();
    sfx.cut();
  }

  /* ------------------------- اللغة ------------------------- */
  function applyLang() {
    var html = document.documentElement;
    html.setAttribute('lang', currentLang === 'ar'
      ? (currentDialect === 'eg' ? 'ar-EG' : (currentDialect === 'gulf' ? 'ar-SA' : 'ar'))
      : 'en');
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.title = L(S.meta.title);
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', L(S.meta.description));

    var skip = $('.skip-link');
    if (skip) skip.textContent = currentLang === 'ar' ? 'تخطي إلى المحتوى' : 'Skip to content';

    var label = $('#langLabel');
    if (label) label.textContent = currentLang === 'ar' ? 'EN' : 'عربي';

    var copy = $('#copyBadge');
    if (copy) copy.textContent = currentLang === 'ar' ? 'نسخ' : 'COPY';

    fillModalLabels();
  }

  function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    langManual = true;
    if (currentLang === 'ar' && geoCountry) {
      var loc = localeForCountry(geoCountry);
      if (loc.lang === 'ar') currentDialect = loc.dialect;
    }
    try {
      localStorage.setItem('nabhan-lang', currentLang);
      localStorage.setItem('nabhan-lang-manual', '1');
    } catch (e) {}
    clockStart = Date.now();
    sfx.toggle();
    cutFlash();
    renderAll();
    /* لو المودال مفتوح وقت تبديل اللغة، عيد فتحه بلغة جديدة */
    if ($('#videoModal') && $('#videoModal').classList.contains('is-open') && currentProjectId) {
      openProjectModal(currentProjectId);
    }
    /* لغة لوحة الستايل كمان */
    buildStylePop();
  }

  /* ------------------------- التواصل والفورم ------------------------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function bindContact() {
    var emailBtn = $('#emailChannel');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        var email = S.contact.email;
        var done = function () {
          var badge = $('#copyBadge');
          if (!badge) return;
          badge.textContent = currentLang === 'ar' ? 'تم النسخ' : 'COPIED';
          setTimeout(function () {
            badge.textContent = currentLang === 'ar' ? 'نسخ' : 'COPY';
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done).catch(function () { fallbackCopy(email); done(); });
        } else { fallbackCopy(email); done(); }
      });
    }

    var form = $('#inquiryForm');
    if (form) {
      /* موعد التسليم: اختيار سريع أو تاريخ محدد — واحد بس في كل مرة، والاتنين اختياري */
      var deadlineInput = $('#fDeadline');
      var deadlineClearBtn = $('#fDeadlineClear');
      var deadlineChipsEls = $$('.deadline-chip', form);
      function todayIsoLocal() {
        var d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      }
      if (deadlineInput) deadlineInput.min = todayIsoLocal();
      function syncDeadlineClear() {
        var has = (deadlineInput && deadlineInput.value) ||
          deadlineChipsEls.some(function (c) { return c.classList.contains('is-active'); });
        if (deadlineClearBtn) deadlineClearBtn.hidden = !has;
      }
      function clearDeadline() {
        deadlineChipsEls.forEach(function (c) { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
        if (deadlineInput) { deadlineInput.value = ''; deadlineInput.setCustomValidity(''); }
        syncDeadlineClear();
      }
      deadlineChipsEls.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var wasActive = chip.classList.contains('is-active');
          deadlineChipsEls.forEach(function (c) { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
          if (!wasActive) { chip.classList.add('is-active'); chip.setAttribute('aria-pressed', 'true'); }
          if (deadlineInput) { deadlineInput.value = ''; deadlineInput.setCustomValidity(''); }
          syncDeadlineClear();
        });
      });
      if (deadlineInput) {
        deadlineInput.addEventListener('change', function () {
          if (deadlineInput.value) {
            deadlineChipsEls.forEach(function (c) { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
          }
          syncDeadlineClear();
        });
      }
      if (deadlineClearBtn) deadlineClearBtn.addEventListener('click', clearDeadline);
      syncDeadlineClear();

      /* رسائل تحقق واضحة بلغة الموقع بدل رسائل المتصفح الافتراضية */
      var fieldMsgs = {
        fName:    { ar: 'من فضلك اكتب الاسم أو اسم العلامة التجارية.', en: 'Please enter your name or brand.' },
        fContact: { ar: 'من فضلك اكتب البريد الإلكتروني أو رقم الواتساب.', en: 'Please enter your email or WhatsApp number.' },
        fRef:     { ar: 'من فضلك اكتب رابطًا صحيحًا يبدأ بـ https:// أو سيب الخانة فاضية.', en: 'Please enter a valid link starting with https:// or leave it empty.' },
        fDeadline:{ ar: 'من فضلك اختار تاريخ تسليم من النهارده أو بعده، أو سيب الخانة فاضية.', en: 'Please choose a deadline from today onward, or leave it empty.' },
        fMsg:     { ar: 'من فضلك اكتب تفاصيل المشروع.', en: 'Please describe your project.' }
      };
      $$('input, textarea, select', form).forEach(function (el) {
        el.addEventListener('invalid', function () {
          var m = fieldMsgs[el.id];
          el.setCustomValidity(m ? (currentLang === 'ar' ? m.ar : m.en) : '');
        });
        el.addEventListener('input', function () { el.setCustomValidity(''); });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        $$('input, textarea, select', form).forEach(function (el) { el.setCustomValidity(''); });
        if (deadlineInput && deadlineInput.value && deadlineInput.value < todayIsoLocal()) {
          deadlineInput.setCustomValidity(currentLang === 'ar'
            ? 'من فضلك اختار تاريخ تسليم من النهارده أو بعده، أو سيب الخانة فاضية.'
            : 'Please choose a deadline from today onward, or leave it empty.');
        }
        var contactEl = $('#fContact'), contactVal = contactEl.value.trim();
        var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactVal);
        var isPhone = /^\+?[\d\s()\-]{8,18}$/.test(contactVal) && (contactVal.replace(/\D/g,'').length >= 8);
        var errEl = $('#fContactError');
        if (contactVal && !isEmail && !isPhone) {
          var em = currentLang === 'ar' ? 'اكتب بريدًا إلكترونيًا صحيحًا أو رقم واتساب صحيحًا.' : 'Enter a valid email or WhatsApp number.';
          contactEl.setCustomValidity(em);
          if (errEl) { errEl.textContent = em; errEl.hidden = false; }
        } else if (errEl) { errEl.hidden = true; }
        if (!form.checkValidity()) { form.reportValidity(); return; }

        var name = $('#fName').value.trim();
        var contact = $('#fContact').value.trim();
        var type = $('#fType').value;
        var ref = $('#fRef').value.trim();
        var budget = $('#fBudget') ? $('#fBudget').value.trim() : '';
        var deadline = '';
        var activeChip = $('.deadline-chip.is-active', form);
        if (deadlineInput && deadlineInput.value) {
          var parts = deadlineInput.value.split('-');
          var dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
          var formatted = deadlineInput.value;
          try {
            formatted = new Intl.DateTimeFormat(currentLang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB',
              { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dObj);
          } catch (err) {}
          deadline = formatted + ' (' + deadlineInput.value + ')';
        } else if (activeChip) {
          var opts = (S.contact.form.deadline_options && S.contact.form.deadline_options.length)
            ? S.contact.form.deadline_options : [];
          var match = opts.filter(function (o) { return o.value === activeChip.getAttribute('data-deadline'); })[0];
          deadline = match ? L(match) : activeChip.textContent.trim();
        }
        var goal = $('#fGoal') ? $('#fGoal').value.trim() : '';
        var clips = $('#fClips') ? $('#fClips').value.trim() : '';
        var caption = $('#fCaption') ? $('#fCaption').value : '';
        var ratio = $('#fRatio') ? $('#fRatio').value : '';
        var msg = $('#fMsg').value.trim();

        var text = (currentLang === 'ar' ? 'مشروع جديد من الموقع\n' : 'New project from the website\n')
          + (currentLang === 'ar' ? 'الاسم: ' : 'Name: ') + name + '\n'
          + (currentLang === 'ar' ? 'التواصل: ' : 'Contact: ') + contact + '\n'
          + (currentLang === 'ar' ? 'النوع: ' : 'Type: ') + type + '\n'
          + (ref ? ((currentLang === 'ar' ? 'رابط: ' : 'Link: ') + ref + '\n') : '')
          + (budget ? ((currentLang === 'ar' ? 'الميزانية التقريبية: ' : 'Approximate budget: ') + budget + '\n') : '')
          + (goal ? ((currentLang === 'ar' ? 'الهدف والمنصة: ' : 'Goal & platform: ') + goal + '\n') : '')
          + (clips ? ((currentLang === 'ar' ? 'الكليبات والخامات: ' : 'Clips & raw length: ') + clips + '\n') : '')
          + (caption ? ((currentLang === 'ar' ? 'لغة الكابشن: ' : 'Caption language: ') + caption + '\n') : '')
          + (ratio ? ((currentLang === 'ar' ? 'المقاس: ' : 'Aspect ratio: ') + ratio + '\n') : '')
          + (deadline ? ((currentLang === 'ar' ? 'موعد التسليم المطلوب: ' : 'Requested deadline: ') + deadline + '\n') : '')
          + (currentLang === 'ar' ? 'التفاصيل: ' : 'Brief: ') + msg;

        window.open('https://wa.me/' + S.contact.whatsapp_number + '?text=' + encodeURIComponent(text), '_blank');

        form.hidden = true;
        $('#formSuccess').hidden = false;
        sfx.send();
      });
    }

    var reset = $('#formReset');
    if (reset) {
      reset.addEventListener('click', function () {
        $('#inquiryForm').reset();
        $$('.deadline-chip').forEach(function (c) { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
        var dc = $('#fDeadlineClear'); if (dc) dc.hidden = true;
        $('#formSuccess').hidden = true;
        $('#inquiryForm').hidden = false;
      });
    }

    $$('[data-package]').forEach(function (a) {
      a.addEventListener('click', function () {
        var sel = $('#fType');
        if (sel) { var want = a.getAttribute('data-package');
          Array.prototype.forEach.call(sel.options, function (o) { if (o.text === want) sel.value = o.value; }); }
      });
    });
    $$('[data-type]').forEach(function (a) {
      a.addEventListener('click', function () {
        var sel = $('#fType');
        if (sel) {
          var want = a.getAttribute('data-type');
          Array.prototype.forEach.call(sel.options, function (o) {
            if (o.text === want) sel.value = o.value;
          });
        }
      });
    });
    $$('.hero-shot[data-project]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); openProjectModal(a.getAttribute('data-project')); });
    });
    $$('.faq-item').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) $$('.faq-item').forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  }

  /* ------------------------- الفلاتر ------------------------- */
  function bindFilters() {
    $$('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.dataset.filter;
        $$('.filter-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn); });
        renderPortfolio();
        cutFlash();
      });
    });
  }

  /* ------------------------- أصوات عامة ------------------------- */
  function bindGlobalSounds() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('.filter-btn')) { sfx.whoosh(); return; }
      if (e.target.closest('.work-card')) return;
      if (e.target.closest('.modal-close')) return;
      if (e.target.closest('.btn, .lang-toggle, .sound-toggle, .social-link, .menu-btn, .channel')) sfx.click();
    });
  }

  /* ------------------------- الظهور عند التمرير ------------------------- */
  var revealIO = null;
  function observeReveals() {
    var els = $$('.reveal, .reveal-left, .reveal-zoom');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-active'); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-active');
            revealIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(function (el) {
      if (!el.style.transitionDelay && el.parentElement) {
        var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList && (c.classList.contains('reveal') || c.classList.contains('reveal-left') || c.classList.contains('reveal-zoom'));
        });
        var idx = sibs.indexOf(el);
        if (idx > 0) el.style.transitionDelay = Math.min(idx * 80, 320) + 'ms';
      }
      revealIO.observe(el);
    });
  }

  /* ------------------------- التمرير والتقدم والبارالاكس ------------------------- */
  function bindScroll() {
    var header = $('#siteHeader');
    var bar = $('#scrollProgress');
    var hero = $('.hero');
    var heroContainer = hero ? hero.querySelector('.container') : null;
    var frame = hero ? hero.querySelector('.hero-frame') : null;

    var onScroll = function () {
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (header) header.classList.toggle('is-scrolled', y > 10);

      if (!reduceMotion && hero && y < window.innerHeight * 1.2) {
        if (heroContainer) heroContainer.style.transform = 'translateY(' + (y * 0.16) + 'px)';
        if (frame) frame.style.transform = 'translateY(' + (y * 0.08) + 'px)';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------- عدّاد الأرقام ------------------------- */
  function animateStats() {
    if (reduceMotion) return;
    $$('.stat-value').forEach(function (valEl) {
      var raw = valEl.getAttribute('data-value') || '';
      if (!/^[0-9]+$/.test(raw)) return;            // القيم النصية (9:16 مثلاً) تظهر زي ما هي
      var target = parseInt(raw, 10);
      if (target < 20) return;               // أرقام صغيرة (زي 4) تظهر ثابتة من غير عدّ مضلل
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1300, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        valEl.childNodes[0].nodeValue = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
        else valEl.childNodes[0].nodeValue = String(target);
      }
      requestAnimationFrame(step);
    });
  }

    /* ------------------------- الإعلانات ------------------------- */
  function adSlotHtml(key) {
    var cls = key === 'infeed' ? 'ad-slot ad-slot--rect' : 'ad-slot ad-slot--leader';
    return '<div class="container ad-wrap"><div class="' + cls + '" data-ad="' + key + '"></div></div>';
  }

  function loadAdScript() {
    if (!S.ads || !S.ads.client) return;
    if (document.getElementById('adsense-script')) return;
    var s = document.createElement('script');
    s.id = 'adsense-script';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(S.ads.client);
    document.head.appendChild(s);
  }

  function initAds() {
    var cfg = S.ads;
    if (!cfg || !cfg.enabled || !cfg.client) return;
    loadAdScript();
    $$('.ad-slot').forEach(function (slot) {
      var key = slot.dataset.ad;
      var sid = (cfg.slots || {})[key];
      if (!sid) { slot.remove(); return; }
      slot.innerHTML = '<span class="ad-label">' + esc(L(cfg.label)) + '</span>'
        + '<ins class="adsbygoogle" style="display:block"'
        + ' data-ad-client="' + esc(cfg.client) + '"'
        + ' data-ad-slot="' + esc(sid) + '"'
        + ' data-ad-format="' + (key === 'infeed' ? 'fluid' : 'auto') + '"'
        + (key === 'infeed' ? ' data-ad-layout-key="-fb+5w+4e-db+86"' : '')
        + ' data-full-width-responsive="true"></ins>';
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    });
  }

  /* ------------------------- العرض العام ------------------------- */
  function renderAll() {
    var app = $('#app');
    app.innerHTML = renderHero()
      + renderMarquee()
      + (S.ads && S.ads.enabled ? adSlotHtml('leaderboard') : '')
      + renderWork()
      + '<div class="film-strip" aria-hidden="true"></div>'
      + renderServices()
      + '<div class="film-strip" aria-hidden="true"></div>'
      + renderPricing()
      + renderArsenal()
      + '<div class="edit-timeline-band">' + renderEditTimeline() + '</div>'
      + renderAbout()
      + renderFaq()
      + (S.ads && S.ads.enabled ? adSlotHtml('infeed') : '')
      + renderContact();

    renderHeader();
    renderFooter();
    renderModal();
    applyLang();
    renderPortfolio();
    bindFilters();
    initPricing();
    bindContact();
    bindScroll();
    observeReveals();
    initTilt();
    initMotionExtras();

    var reel = $('#showreelBtn');
    if (reel) reel.addEventListener('click', openShowreel);

    startClock();
    setTimeout(animateStats, 350);
    initCursor();
    initSpotlight();
    initHoverSounds();
    bindPalette();
    initAds();
  }

  /* ------------------------- مؤشر ماوس مخصص ------------------------- */
  function initCursor() {
    if (reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    if ($('.cursor-ring')) return;

    var dot = document.createElement('div'); dot.className = 'cursor-dot';
    var ring = document.createElement('div'); ring.className = 'cursor-ring';
    ring.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true">'
      + '<circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="1"/>'
      + '<path d="M20 1v7M20 32v7M1 20h7M32 20h7" stroke="currentColor" stroke-width="1"/>'
      + '</svg>';
    document.body.appendChild(dot); document.body.appendChild(ring);
    document.documentElement.classList.add('has-cursor');

    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var rx = mx, ry = my;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.3;
      ry += (my - ry) * 0.3;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', function (e) {
      var hit = e.target.closest('a, button, .work-card, .filter-btn, .social-link, .channel, input, select, textarea');
      ring.classList.toggle('is-active', !!hit);
    });
  }

  /* ------------------------- توهج الماوس في الهيرو ------------------------- */
  function initSpotlight() {
    if (reduceMotion) return;
    var hero = $('.hero');
    if (!hero || $('.hero-spot')) return;
    var spot = document.createElement('div');
    spot.className = 'hero-spot';
    hero.appendChild(spot);
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      spot.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(2) + '%');
      spot.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(2) + '%');
    }, { passive: true });
  }

  /* ------------------------- إمالة الكروت وتوهج الماوس ------------------------- */
  function initTilt() {
    if (reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    $$('.work-card, .svc-card, .tool-card, .price-card').forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      var strength = card.classList.contains('work-card') ? 1 : 0.45;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-py * 6 * strength).toFixed(2) + 'deg) rotateY(' + (px * 8 * strength).toFixed(2) + 'deg) translateY(-5px)';
        card.style.setProperty('--mx', ((px + 0.5) * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((py + 0.5) * 100).toFixed(1) + '%');
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      });
    });
  }


  /* ------------------------- حركات إضافية: مغناطيسي + بارالاكس ------------------------- */
  function initMotionExtras() {
    if (reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('.btn-primary, .btn-whatsapp').forEach(function (btn) {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = '1';
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform = 'translate(' + (x * 8).toFixed(1) + 'px,' + (y * 6).toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
    var visual = $('.hero-visual');
    var hero = $('.hero');
    if (visual && hero && !hero.dataset.parallaxBound) {
      hero.dataset.parallaxBound = '1';
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        visual.style.setProperty('--px', x.toFixed(3));
        visual.style.setProperty('--py', y.toFixed(3));
      });
      hero.addEventListener('mouseleave', function () {
        visual.style.setProperty('--px', '0');
        visual.style.setProperty('--py', '0');
      });
    }
  }

  /* ------------------------- ومضة القطع ------------------------- */
  function cutFlash() {
    if (reduceMotion) return;
    var f = document.createElement('div');
    f.className = 'cut-flash';
    document.body.appendChild(f);
    requestAnimationFrame(function () { f.classList.add('go'); });
    setTimeout(function () { if (f.parentNode) f.remove(); }, 320);
  }

  /* ------------------------- أصوات التحويم ------------------------- */
  var lastHoverSfx = 0;
  function initHoverSounds() {
    var sel = 'a, button, .work-card, .filter-btn, .social-link, .channel';
    document.addEventListener('mouseover', function (e) {
      if (!e.target.closest(sel)) return;
      var now = Date.now();
      if (now - lastHoverSfx < 70) return;
      lastHoverSfx = now;
      sfx.hover();
    });
  }

  /* ------------------------- موجة صوتية مزخرفة ------------------------- */
  function waveformBars(n) {
    var out = '';
    for (var i = 0; i < n; i++) out += '<span style="animation-delay:' + (i * 55) + 'ms"></span>';
    return out;
  }

  /* ------------------------- ستايلات وألوان الموقع ------------------------- */
  var PALETTES = [
    { id: 'crimson', ar: 'قرمزي',  en: 'Crimson', accent: '#DC2626', dark: '#991B1B' },
    { id: 'rose',    ar: 'وردي',   en: 'Rose',    accent: '#F43F5E', dark: '#BE123C' },
    { id: 'amber',   ar: 'كهرماني', en: 'Amber',   accent: '#F59E0B', dark: '#B45309' },
    { id: 'emerald', ar: 'زمردي',  en: 'Emerald', accent: '#10B981', dark: '#047857' },
    { id: 'sky',     ar: 'سماوي',  en: 'Sky',     accent: '#0EA5E9', dark: '#0369A1' },
    { id: 'violet',  ar: 'بنفسجي', en: 'Violet',  accent: '#8B5CF6', dark: '#6D28D9' }
  ];

  /* الستايلات الكاملة: كل واحد بيغيّر منظومة الألوان كلها */
  var THEMES = [
    { id: 'cinema',    ar: 'سينمائي',     en: 'Cinema',   bg: '#09090B', surface: '#121215', text: '#FAFAFA', accent: '#DC2626' },
    { id: 'studio',    ar: 'استوديو فاتح', en: 'Studio',   bg: '#F4F4F1', surface: '#FFFFFF', text: '#131316', accent: '#E11D48' },
    { id: 'midnight',  ar: 'منتصف الليل', en: 'Midnight', bg: '#080F1E', surface: '#0E1729', text: '#EEF2FF', accent: '#3B82F6' },
    { id: 'emerald',   ar: 'زمردي',       en: 'Emerald',  bg: '#06120D', surface: '#0B1D15', text: '#ECFDF5', accent: '#10B981' },
    { id: 'royal',     ar: 'بنفسجي ملكي',  en: 'Royal',    bg: '#0E0919', surface: '#170F28', text: '#F5F3FF', accent: '#8B5CF6' },
    { id: 'editorial', ar: 'ورقي تحريري',  en: 'Editorial',bg: '#F3EEE2', surface: '#FBF8EF', text: '#1C1917', accent: '#B45309' }
  ];

  function savedTheme() {
    var id = null;
    try { id = localStorage.getItem('nabhan-theme'); } catch (e) {}
    return THEMES.find(function (t) { return t.id === id; }) || THEMES[0];
  }

  function setTheme(id) {
    var t = THEMES.find(function (x) { return x.id === id; }) || THEMES[0];
    document.documentElement.setAttribute('data-theme', t.id);
    paintThemes();
  }

  function paintThemes() {
    var cur = document.documentElement.getAttribute('data-theme') || 'cinema';
    $$('.theme-card').forEach(function (c) { c.classList.toggle('is-active', c.dataset.id === cur); });
  }

  function clearAccent() {
    var st = document.documentElement.style;
    st.removeProperty('--accent');
    st.removeProperty('--accent-dark');
    try { localStorage.removeItem('nabhan-accent'); } catch (e) {}
    $$('.swatch').forEach(function (s) { s.classList.remove('is-active'); });
  }

  function applyPalette(p) {
    if (!p) return;
    document.documentElement.style.setProperty('--accent', p.accent);
    document.documentElement.style.setProperty('--accent-dark', p.dark);
    try { localStorage.setItem('nabhan-accent', p.id); } catch (e) {}
    $$('.swatch').forEach(function (s) { s.classList.toggle('is-active', s.dataset.id === p.id); });
  }

  function savedPalette() {
    var id = null;
    try { id = localStorage.getItem('nabhan-accent'); } catch (e) {}
    return PALETTES.find(function (p) { return p.id === id; }) || null;
  }

  function buildStylePop() {
    var pop = $('#palettePop');
    if (!pop) return;
    pop.innerHTML =
      '<div class="style-pop-head">' + (currentLang === 'ar' ? A('ستايل الموقع', 'ستايل الموقع', 'نمط الموقع') : 'SITE STYLE') + '</div>'
      + '<div class="theme-grid">' + THEMES.map(function (t) {
          return '<button type="button" class="theme-card" data-id="' + t.id + '" title="' + esc(L(t)) + '" aria-label="' + esc(L(t)) + '">'
            + '<span class="theme-preview" style="background:' + t.bg + '">'
            +   '<i style="background:' + t.accent + ';width:56%"></i>'
            +   '<i style="background:' + t.text + ';opacity:.38;width:84%"></i>'
            +   '<i style="background:' + t.text + ';opacity:.2;width:64%"></i>'
            + '</span>'
            + '<span class="theme-name">' + esc(L(t)) + '</span>'
            + '</button>';
        }).join('') + '</div>'
      + '<div class="style-pop-sep"></div>'
      + '<div class="style-pop-head" style="margin-bottom:8px">' + (currentLang === 'ar' ? 'لون التمييز' : 'ACCENT COLOUR') + '</div>'
      + '<div class="swatch-row">' + PALETTES.map(function (p) {
          return '<button class="swatch" type="button" data-id="' + p.id + '" style="--sw:' + p.accent + '" title="' + bidi(L(p)) + '" aria-label="' + bidi(L(p)) + '"></button>';
        }).join('') + '</div>';
    paintThemes();
  }

  function bindPalette() {
    var btn = $('#paletteBtn'), pop = $('#palettePop');
    if (!btn || !pop) return;
    buildStylePop();

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      pop.classList.toggle('is-open');
      sfx.click();
    });

    pop.addEventListener('click', function (e) {
      var th = e.target.closest('.theme-card');
      var sw = e.target.closest('.swatch');
      if (th) {
        setTheme(th.dataset.id);
        try { localStorage.setItem('nabhan-theme', th.dataset.id); } catch (err) {}
        clearAccent();
        buildStylePop();
        sfx.toggle();
        pop.classList.remove('is-open');
        return;
      }
      if (sw) {
        var p = PALETTES.find(function (x) { return x.id === sw.dataset.id; });
        if (p) { applyPalette(p); sfx.toggle(); }
        pop.classList.remove('is-open');
      }
    });

    /* ستايل محفوظ؟ حطه، وبعدين أي لون محفوظ بيتطبق فوقه */
    setTheme(savedTheme().id);
    if (savedPalette()) applyPalette(savedPalette());
    paintThemes();
  }

  /* ------------------------- التشغيل ------------------------- */
  function hideLoader() {
    var l = $('#loader');
    if (l) l.classList.add('is-done');
    try { sessionStorage.setItem('nabhan-loader-seen', '1'); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* الأكسسنت الافتراضي من content.js — بيتحط في :root عشان الستايلات
       (html[data-theme="..."]) تفضل فوقه، والألون المحفوظة تفضل فوق الكل */
    var st = document.createElement('style');
    st.textContent = ':root{--accent:' + (S.meta.accent || '#DC2626')
      + ';--accent-dark:' + (S.meta.accentDark || '#991B1B') + '}';
    document.head.appendChild(st);
    applyPalette(savedPalette());
    renderAll();
    bindGlobalSounds();
    var vm = location.hash.match(/^#v=([\w-]+)$/);
    if (vm) openProjectModal(vm[1]);

    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    // إغلاق قائمة الألوان عند الضغط بره
    document.addEventListener('click', function (e) {
      var pop = $('#palettePop');
      if (!pop || !pop.classList.contains('is-open')) return;
      if (!e.target.closest('#palettePop') && !e.target.closest('#paletteBtn')) pop.classList.remove('is-open');
    });

    var loaderSeen = false;
    try { loaderSeen = !!sessionStorage.getItem('nabhan-loader-seen'); } catch (e) {}
    if (loaderSeen || reduceMotion) hideLoader();
    else {
      requestAnimationFrame(function () { setTimeout(hideLoader, 220); });
      setTimeout(hideLoader, 650);
    }
  });
})();

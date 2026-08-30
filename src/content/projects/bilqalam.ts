import { defineProject } from '../schema'

export default defineProject({
  slug: 'bilqalam',
  title: {
    en: 'Bilqalam Institute — Quran & Arabic Learning',
    ar: 'معهد بالقلم — تعليم القرآن والعربية',
  },
  shortTitle: { en: 'Bilqalam', ar: 'بالقلم' },
  tagline: {
    en: 'A bilingual learning platform where the Arabic layout is designed first and the English one mirrors it — not the other way round.',
    ar: 'منصّة تعليمية ثنائية اللغة، اتصمّمت بالعربي الأول والإنجليزي بيعكسه — مش العكس.',
  },
  client: { en: 'Bilqalam Institute', ar: 'معهد بالقلم' },
  industry: { en: 'Education · E-learning', ar: 'تعليم · تعلّم إلكتروني' },
  platform: 'web',
  market: { en: 'Arabic speakers worldwide', ar: 'الناطقون بالعربية حول العالم' },
  productLanguages: ['ar', 'en'],
  year: 2026,
  role: {
    en: 'UI Designer — website redesign',
    ar: 'مصمّمة واجهات — إعادة تصميم الموقع',
  },
  tools: ['Figma'],
  liveUrl: 'https://bilqalaminstitute.net/',
  tier: 1,
  featured: true,
  order: 2,
  palette: { bg: '#0F3D3E', accent: '#C9A24D', fg: '#FBF7EE' },
  cover: 'bilqalam/home',
  hero: 'bilqalam/home',
  screens: [
    {
      image: 'bilqalam/home-full',
      alt: {
        en: 'Bilqalam home page: hero with a video, learner statistics, path finder, featured courses, testimonials and FAQ.',
        ar: 'الصفحة الرئيسية لمعهد بالقلم: واجهة بفيديو، وإحصاءات، ومحدّد المسار، والكورسات المميزة، وآراء الطلاب، والأسئلة الشائعة.',
      },
      caption: {
        en: 'The home page answers one question in sequence: is this for me, what will I learn, who else did it, and what do I do next.',
        ar: 'الصفحة الرئيسية بترد على سؤال واحد بالترتيب: هل ده يخصّني، هتعلّم إيه، مين اتعلّم قبلي، وأعمل إيه دلوقتي.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/login-ar',
      alt: {
        en: 'Arabic sign-in screen: form on the right, illustrated Quran panel with a welcome message on the left.',
        ar: 'شاشة تسجيل الدخول بالعربية: النموذج على اليمين، ولوحة مصوّرة برسالة ترحيب على الشمال.',
      },
      caption: {
        en: 'Arabic layout: the form starts on the right, the eye enters from the right, and the language switch sits in the opposite corner from the reading start.',
        ar: 'التخطيط العربي: النموذج بيبدأ من اليمين، والعين بتدخل من اليمين، ومبدّل اللغة في الركن المقابل لنقطة بداية القراءة.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/login-en',
      alt: {
        en: 'English sign-in screen: the same layout mirrored, form on the left and illustrated panel on the right.',
        ar: 'شاشة تسجيل الدخول بالإنجليزية: نفس التخطيط معكوسًا، النموذج على الشمال واللوحة على اليمين.',
      },
      caption: {
        en: 'The same screen in English. Every element mirrors, including the corner the language switch lives in — so each reader meets it in the same place relative to how they read.',
        ar: 'نفس الشاشة بالإنجليزية. كل عنصر بينعكس، حتى الركن اللي فيه مبدّل اللغة — فكل قارئ بيلاقيه في نفس المكان بالنسبة لطريقة قراءته.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/courses',
      alt: {
        en: 'Course catalogue with search, track filter chips and course cards showing level, rating and programme badge.',
        ar: 'كتالوج الدورات مع بحث وشرائح فلترة للمسارات وكروت دورات تعرض المستوى والتقييم والبرنامج.',
      },
      caption: {
        en: 'The filter chips carry Arabic labels that vary a lot in length, so the row wraps rather than truncates — a small decision that keeps every track equally findable.',
        ar: 'شرائح الفلترة بأسماء عربية أطوالها مختلفة جدًا، فالصف بيلفّ بدل ما يقصّ — قرار صغير بيخلّي كل مسار قابل للوصول بالتساوي.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/about',
      alt: {
        en: 'About page: institute identity, values and teaching approach.',
        ar: 'صفحة من نحن: تعريف المعهد وقيمه ومنهجه في التدريس.',
      },
      caption: {
        en: 'Long-form Arabic sits on a calm ground with generous leading — the part most bilingual sites get wrong.',
        ar: 'النص العربي الطويل قاعد على أرضية هادية بتباعد أسطر مريح — وده الجزء اللي أغلب المواقع ثنائية اللغة بتغلط فيه.',
      },
    },
    {
      image: 'bilqalam/phone-home',
      alt: {
        en: 'The Bilqalam home page on a phone, with the navigation collapsed to a menu button.',
        ar: 'الصفحة الرئيسية لمعهد بالقلم على الموبايل، والتنقّل متجمّع في زر قائمة.',
      },
      caption: {
        en: 'The same hierarchy at 390px: the promise, the language switch and the sign-in stay reachable without a scroll.',
        ar: 'نفس الترتيب عند عرض ٣٩٠ بكسل: الرسالة ومبدّل اللغة وتسجيل الدخول كلهم في المتناول من غير تمرير.',
      },
    },
  ],
  overview: {
    en: 'Bilqalam Institute teaches Quran, Arabic language and Islamic studies online, to learners who may open the site in Arabic or in English. The platform covers course discovery, programme tracks, and the account area — all of it built to work identically in both reading directions.',
    ar: 'معهد بالقلم بيعلّم القرآن واللغة العربية والدراسات الإسلامية أونلاين، لطلاب ممكن يفتحوا الموقع بالعربي أو بالإنجليزي. المنصّة بتغطّي استكشاف الدورات، ومسارات البرامج، ومنطقة الحساب — وكلها مبنية تشتغل بنفس الكفاءة في اتجاهي القراءة.',
  },
  challenge: {
    en: 'Most bilingual sites design in English and mirror to Arabic at the end, which is why Arabic versions so often feel cramped: tight leading, Latin letter-spacing applied to Arabic, and layouts that never expected a word twice as long. Bilqalam had to feel native in Arabic first, then read just as deliberately in English.',
    ar: 'أغلب المواقع ثنائية اللغة بتتصمّم بالإنجليزي وبتتعكس للعربي في الآخر، وعشان كده النسخة العربية غالبًا بتحسّها مزنوقة: تباعد أسطر ضيق، وتباعد حروف لاتيني مطبّق على العربي، وتخطيط ماكانش متوقّع كلمة ضِعف الطول. بالقلم كان لازم يبقى عربي أصيل الأول، وبعدين يتقري بنفس الدقة بالإنجليزي.',
  },
  process: [
    {
      title: {
        en: 'Set the Arabic type scale before the English one',
        ar: 'ضبطت مقياس الخط العربي قبل الإنجليزي',
      },
      body: {
        en: 'Arabic needs more line height and no negative tracking to stay legible, and it reads optically smaller at the same point size. I set the Arabic scale first, then derived the English one from it — so English adapts to Arabic rather than Arabic squeezing into English.',
        ar: 'العربي محتاج تباعد أسطر أكبر وممنوع عليه التقارب السالب عشان يفضل مقروء، وبيبان بصريًا أصغر عند نفس المقاس. ضبطت المقياس العربي الأول، واشتقّيت منه الإنجليزي — فالإنجليزي هو اللي بيتأقلم مع العربي، مش العكس.',
      },
    },
    {
      title: {
        en: 'Mirrored structure, not just alignment',
        ar: 'عكست الهيكل، مش المحاذاة بس',
      },
      body: {
        en: 'Flipping text alignment is the easy half. The split-screen sign-in swaps sides entirely, the language switch moves to the opposite corner, and directional arrows reverse — so the reading order stays intact instead of the page merely looking mirrored.',
        ar: 'قلب محاذاة النص هو النص السهل. شاشة الدخول المقسومة بتبدّل الجهتين بالكامل، ومبدّل اللغة بينتقل للركن المقابل، والأسهم الاتجاهية بتنعكس — فترتيب القراءة بيفضل سليم، مش الصفحة تبان معكوسة وبس.',
      },
    },
    {
      title: {
        en: 'Chose a palette with cultural weight',
        ar: 'اخترت لوحة ألوان لها وزن ثقافي',
      },
      body: {
        en: 'Deep teal, gold and warm cream carry the subject without decorating it. Ornament stays confined to one illustrated panel and a faint background pattern, so the interface itself remains quiet and the content leads.',
        ar: 'الأخضر المزرق الغامق والذهبي والكريمي الدافي بيحملوا موضوع المعهد من غير مبالغة. الزخرفة اتحصرت في لوحة مصوّرة واحدة ونقشة خفيفة في الخلفية، فالواجهة نفسها فضلت هادية والمحتوى هو اللي بيتقدّم.',
      },
    },
    {
      title: {
        en: 'Made the catalogue survive long Arabic titles',
        ar: 'خلّيت الكتالوج يتحمّل عناوين عربية طويلة',
      },
      body: {
        en: 'Arabic course names run long and rarely abbreviate well. Cards were sized around the longest real title in the catalogue rather than a placeholder, and the filter row wraps instead of hiding tracks behind a scroll.',
        ar: 'أسماء الكورسات بالعربي بتطول ونادرًا ما تتختصر بشكل كويس. حجّمت الكروت على أطول عنوان حقيقي في الكتالوج مش على نص افتراضي، وصفّ الفلاتر بيلفّ بدل ما يخبّي مسارات ورا تمرير.',
      },
    },
  ],
  solution: {
    en: 'A platform that reads as a native Arabic product and as a native English one, from the same components. The paired sign-in screens are the clearest evidence: identical hierarchy, fully mirrored structure, and typography tuned separately for each script.',
    ar: 'منصّة بتتقري كمنتج عربي أصيل وكمنتج إنجليزي أصيل، من نفس المكوّنات. شاشتا الدخول المتقابلتين هما أوضح دليل: نفس الترتيب، وهيكل معكوس بالكامل، وضبط طباعي مستقل لكل كتابة.',
  },
  highlights: [
    {
      en: 'Fully mirrored Arabic and English layouts, designed Arabic-first',
      ar: 'تخطيطان عربي وإنجليزي معكوسان بالكامل، بأولوية للعربي',
    },
    {
      en: 'Separate type tuning per script — line height, tracking and optical size',
      ar: 'ضبط طباعي مستقل لكل كتابة — تباعد الأسطر والحروف والحجم البصري',
    },
    {
      en: 'Course catalogue with four tracks, wrapping filters and long-title-safe cards',
      ar: 'كتالوج دورات بأربع مسارات وفلاتر تلتفّ وكروت تستوعب العناوين الطويلة',
    },
    {
      en: 'Teal, gold and cream palette that carries the subject without ornament overload',
      ar: 'لوحة ألوان أخضر مزرق وذهبي وكريمي بتعبّر عن الموضوع من غير زخرفة زائدة',
    },
  ],
  outcome: null,
})

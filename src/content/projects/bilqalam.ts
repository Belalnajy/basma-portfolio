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
    ar: 'منصّة تعليمية ثنائية اللغة، صُمّمت بالعربية أولًا ثم عكستها الإنجليزية — لا العكس.',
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
        ar: 'الصفحة الرئيسية لمعهد بالقلم: واجهة رئيسية بمقطع مرئي، وإحصاءات، ومحدّد المسار، والدورات المميّزة، وآراء الطلاب، والأسئلة الشائعة.',
      },
      caption: {
        en: 'The home page answers one question in sequence: is this for me, what will I learn, who else did it, and what do I do next.',
        ar: 'تجيب الصفحة الرئيسية عن أسئلة الزائر بالترتيب: هل هذا يناسبني، وماذا سأتعلّم، ومن سبقني إليه، وما خطوتي التالية.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/login-ar',
      alt: {
        en: 'Arabic sign-in screen: form on the right, illustrated Quran panel with a welcome message on the left.',
        ar: 'شاشة تسجيل الدخول بالعربية: النموذج على اليمين، ولوحة مصوّرة تحمل رسالة ترحيب على اليسار.',
      },
      caption: {
        en: 'Arabic layout: the form starts on the right, the eye enters from the right, and the language switch sits in the opposite corner from the reading start.',
        ar: 'التخطيط العربي: يبدأ النموذج من اليمين حيث تدخل العين، ويقع مبدّل اللغة في الركن المقابل لنقطة بدء القراءة.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/login-en',
      alt: {
        en: 'English sign-in screen: the same layout mirrored, form on the left and illustrated panel on the right.',
        ar: 'شاشة تسجيل الدخول بالإنجليزية: التخطيط نفسه معكوسًا، فالنموذج على اليسار واللوحة على اليمين.',
      },
      caption: {
        en: 'The same screen in English. Every element mirrors, including the corner the language switch lives in — so each reader meets it in the same place relative to how they read.',
        ar: 'الشاشة ذاتها بالإنجليزية. ينعكس كل عنصر، حتى الركن الذي يقع فيه مبدّل اللغة، فيجده كل قارئ في الموضع نفسه نسبةً إلى اتجاه قراءته.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/courses',
      alt: {
        en: 'Course catalogue with search, track filter chips and course cards showing level, rating and programme badge.',
        ar: 'كتالوج الدورات مع بحث وشرائح تصفية للمسارات وبطاقات تعرض المستوى والتقييم والبرنامج.',
      },
      caption: {
        en: 'The filter chips carry Arabic labels that vary a lot in length, so the row wraps rather than truncates — a small decision that keeps every track equally findable.',
        ar: 'تحمل شرائح التصفية أسماء عربية شديدة التفاوت في الطول، لذا يلتفّ الصفّ بدل أن يقتطع النص — قرار صغير يجعل كل مسار متاحًا بالقدر نفسه.',
      },
      feature: true,
    },
    {
      image: 'bilqalam/about',
      alt: {
        en: 'About page: institute identity, values and teaching approach.',
        ar: 'صفحة «من نحن»: تعريف المعهد وقيمه ومنهجه في التدريس.',
      },
      caption: {
        en: 'Long-form Arabic sits on a calm ground with generous leading — the part most bilingual sites get wrong.',
        ar: 'يستقرّ النص العربي الطويل على أرضية هادئة بتباعد أسطر مريح — وهو الجانب الذي تخطئ فيه معظم المواقع ثنائية اللغة.',
      },
    },
    {
      image: 'bilqalam/phone-home',
      alt: {
        en: 'The Bilqalam home page on a phone, with the navigation collapsed to a menu button.',
        ar: 'الصفحة الرئيسية لمعهد بالقلم على الهاتف، وقد تجمّع التنقّل في زر قائمة.',
      },
      caption: {
        en: 'The same hierarchy at 390px: the promise, the language switch and the sign-in stay reachable without a scroll.',
        ar: 'الترتيب نفسه عند عرض ٣٩٠ بكسل: تبقى الرسالة ومبدّل اللغة وتسجيل الدخول في المتناول دون تمرير.',
      },
    },
  ],
  overview: {
    en: 'Bilqalam Institute teaches Quran, Arabic language and Islamic studies online, to learners who may open the site in Arabic or in English. The platform covers course discovery, programme tracks, and the account area — all of it built to work identically in both reading directions.',
    ar: 'يُدرّس معهد بالقلم القرآن الكريم واللغة العربية والدراسات الإسلامية عبر الإنترنت، لطلاب قد يفتحون الموقع بالعربية أو بالإنجليزية. تغطّي المنصّة استكشاف الدورات، ومسارات البرامج، ومنطقة الحساب — وجميعها مبنيّة لتعمل بالكفاءة نفسها في اتجاهَي القراءة.',
  },
  challenge: {
    en: 'Most bilingual sites design in English and mirror to Arabic at the end, which is why Arabic versions so often feel cramped: tight leading, Latin letter-spacing applied to Arabic, and layouts that never expected a word twice as long. Bilqalam had to feel native in Arabic first, then read just as deliberately in English.',
    ar: 'تُصمَّم معظم المواقع ثنائية اللغة بالإنجليزية ثم تُعكَس إلى العربية في النهاية، ولهذا تبدو النسخة العربية غالبًا ضيّقة: تباعد أسطر قليل، وتباعد حروف لاتيني مُطبَّق على العربية، وتخطيط لم يتوقّع كلمة تبلغ ضعف الطول. كان على بالقلم أن يكون عربيًّا أصيلًا أولًا، ثم يُقرأ بالدقّة نفسها بالإنجليزية.',
  },
  process: [
    {
      title: {
        en: 'Set the Arabic type scale before the English one',
        ar: 'ضبط مقياس الخط العربي قبل الإنجليزي',
      },
      body: {
        en: 'Arabic needs more line height and no negative tracking to stay legible, and it reads optically smaller at the same point size. I set the Arabic scale first, then derived the English one from it — so English adapts to Arabic rather than Arabic squeezing into English.',
        ar: 'تحتاج العربية إلى تباعد أسطر أوسع، ولا يصحّ فيها التقارب السالب بين الحروف، كما تبدو بصريًّا أصغر عند المقاس نفسه. ضبطتُ المقياس العربي أولًا واشتققتُ منه الإنجليزي، فصارت الإنجليزية هي التي تتكيّف مع العربية لا العكس.',
      },
    },
    {
      title: {
        en: 'Mirrored structure, not just alignment',
        ar: 'عكس الهيكل لا المحاذاة وحدها',
      },
      body: {
        en: 'Flipping text alignment is the easy half. The split-screen sign-in swaps sides entirely, the language switch moves to the opposite corner, and directional arrows reverse — so the reading order stays intact instead of the page merely looking mirrored.',
        ar: 'قلب محاذاة النص هو النصف السهل من المهمّة. أمّا شاشة الدخول المقسومة فتبدّل الجهتين بالكامل، وينتقل مبدّل اللغة إلى الركن المقابل، وتنعكس الأسهم الاتجاهية — فيبقى ترتيب القراءة سليمًا بدل أن تبدو الصفحة معكوسة فحسب.',
      },
    },
    {
      title: {
        en: 'Chose a palette with cultural weight',
        ar: 'اختيار لوحة ألوان ذات وزن ثقافي',
      },
      body: {
        en: 'Deep teal, gold and warm cream carry the subject without decorating it. Ornament stays confined to one illustrated panel and a faint background pattern, so the interface itself remains quiet and the content leads.',
        ar: 'يحمل الأخضر المزرقّ الداكن والذهبي والكريمي الدافئ موضوع المعهد دون مبالغة. وقد حُصرت الزخرفة في لوحة مصوّرة واحدة ونقش خفيف في الخلفية، فبقيت الواجهة هادئة وتقدّم المحتوى نفسه.',
      },
    },
    {
      title: {
        en: 'Made the catalogue survive long Arabic titles',
        ar: 'تصميم كتالوج يستوعب العناوين العربية الطويلة',
      },
      body: {
        en: 'Arabic course names run long and rarely abbreviate well. Cards were sized around the longest real title in the catalogue rather than a placeholder, and the filter row wraps instead of hiding tracks behind a scroll.',
        ar: 'تطول أسماء الدورات بالعربية ونادرًا ما تُختصر اختصارًا موفّقًا. حدّدتُ مقاس البطاقات وفق أطول عنوان حقيقي في الكتالوج لا وفق نص افتراضي، ويلتفّ صفّ عوامل التصفية بدل أن يُخفي مسارات خلف تمرير أفقي.',
      },
    },
  ],
  solution: {
    en: 'A platform that reads as a native Arabic product and as a native English one, from the same components. The paired sign-in screens are the clearest evidence: identical hierarchy, fully mirrored structure, and typography tuned separately for each script.',
    ar: 'منصّة تُقرأ كمنتج عربي أصيل وكمنتج إنجليزي أصيل، من المكوّنات ذاتها. وشاشتا الدخول المتقابلتان هما أوضح دليل: الترتيب نفسه، وهيكل معكوس بالكامل، وضبط طباعي مستقلّ لكل كتابة.',
  },
  highlights: [
    {
      en: 'Fully mirrored Arabic and English layouts, designed Arabic-first',
      ar: 'تخطيطان عربي وإنجليزي معكوسان بالكامل، بأولوية للعربية',
    },
    {
      en: 'Separate type tuning per script — line height, tracking and optical size',
      ar: 'ضبط طباعي مستقلّ لكل كتابة: تباعد الأسطر والحروف والحجم البصري',
    },
    {
      en: 'Course catalogue with four tracks, wrapping filters and long-title-safe cards',
      ar: 'كتالوج دورات بأربعة مسارات وعوامل تصفية تلتفّ وبطاقات تستوعب العناوين الطويلة',
    },
    {
      en: 'Teal, gold and cream palette that carries the subject without ornament overload',
      ar: 'لوحة ألوان من الأخضر المزرقّ والذهبي والكريمي تعبّر عن الموضوع دون زخرفة زائدة',
    },
  ],
  outcome: null,
})

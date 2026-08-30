import { defineProject } from '../schema'

export default defineProject({
  slug: 'sf-shopping',
  title: {
    en: 'S&F — Smart & Fast Shopping',
    ar: 'S&F — التسوّق الذكي السريع',
  },
  shortTitle: { en: 'S&F Shopping', ar: 'S&F' },
  tagline: {
    en: 'An Arabic corporate site that has to convince three different audiences — shoppers, merchants and investors — without splitting into three sites.',
    ar: 'موقع مؤسسي عربي لازم يقنع ثلاث فئات مختلفة — متسوّقين وتجّار ومستثمرين — من غير ما ينقسم لتلات مواقع.',
  },
  client: { en: 'Smart & Fast Shopping', ar: 'Smart & Fast Shopping' },
  industry: { en: 'Retail Technology', ar: 'تكنولوجيا التجزئة' },
  platform: 'web',
  market: { en: 'Makkah, Saudi Arabia', ar: 'مكة المكرّمة، السعودية' },
  productLanguages: ['ar'],
  year: 2025,
  role: {
    en: 'UI/UX Designer — corporate website',
    ar: 'تصميم واجهات وتجربة مستخدم — الموقع المؤسسي',
  },
  tools: ['Figma'],
  liveUrl: 'https://smart-fast.com/',
  tier: 1,
  featured: true,
  order: 4,
  palette: { bg: '#FFFFFF', accent: '#4CAF50', fg: '#2E4A5A' },
  cover: 'sf-shopping/home',
  hero: 'sf-shopping/home',
  screens: [
    {
      image: 'sf-shopping/home-full',
      alt: {
        en: 'S&F home page in Arabic: hero, company overview, feature cards, journey steps, FAQ and partner section.',
        ar: 'الصفحة الرئيسية لـ S&F: الواجهة، ونبذة عن الشركة، وكروت المميزات، وخطوات الرحلة، والأسئلة الشائعة، والشركاء.',
      },
      caption: {
        en: 'The home page runs right to left throughout: the app mockup sits on the reading-exit side, and the primary action lands where the eye finishes each line.',
        ar: 'الصفحة الرئيسية شغالة من اليمين للشمال بالكامل: صورة التطبيق في جهة نهاية القراءة، والإجراء الأساسي في المكان اللي العين بتخلّص عنده كل سطر.',
      },
      feature: true,
    },
    {
      image: 'sf-shopping/store',
      alt: {
        en: 'Merchants page: hero, benefit cards, a growth statistics row, supported store types and a full feature list.',
        ar: 'صفحة التجّار: الواجهة، وكروت الفوائد، وصف إحصاءات النمو، وأنواع المتاجر المدعومة، وقائمة المميزات كاملة.',
      },
      caption: {
        en: 'The merchant page is the sales pitch. Benefits come first as scannable cards, numbers second as proof, and the exhaustive feature list last — for the merchant who is already convinced and now comparing.',
        ar: 'صفحة التجّار هي عرض البيع. الفوائد الأول في كروت سريعة القراءة، وبعدين الأرقام كدليل، وقائمة المميزات الكاملة في الآخر — للتاجر اللي اقتنع وبقى بيقارن.',
      },
      feature: true,
    },
    {
      image: 'sf-shopping/about',
      alt: {
        en: 'About page with a portrait-framed photo, company vision statement, and a mission panel with bullet commitments.',
        ar: 'صفحة من نحن بصورة داخل إطار عضوي، وبيان الرؤية، ولوحة الرسالة مع التزامات مختصرة.',
      },
      caption: {
        en: 'Vision and mission are the two blocks investors actually read, so they get real typographic weight instead of being buried in body copy.',
        ar: 'الرؤية والرسالة هما البلوكين اللي المستثمر بيقراهم فعلًا، فأخدوا وزن طباعي حقيقي بدل ما يتدفنوا وسط النص.',
      },
    },
    {
      image: 'sf-shopping/invest',
      alt: {
        en: 'Investor enquiry form with grouped fields for contact details and investment range.',
        ar: 'نموذج استفسار المستثمرين بحقول مجمّعة لبيانات التواصل وحجم الاستثمار.',
      },
      caption: {
        en: 'The investor form asks for the range as preset bands rather than a free number — faster to answer, and easier to route.',
        ar: 'نموذج المستثمر بيطلب حجم الاستثمار كنطاقات جاهزة بدل رقم مفتوح — أسرع في الرد وأسهل في التوجيه.',
      },
    },
  ],
  overview: {
    en: 'Smart & Fast Shopping is a Makkah-based retail-tech company helping traditional stores move to digital operations. The Arabic-first corporate site introduces the company, pitches merchants on joining, and gives investors somewhere credible to land.',
    ar: 'Smart & Fast Shopping شركة تقنية تجزئة مقرّها مكة المكرّمة، بتساعد المتاجر التقليدية تتحوّل رقميًا. الموقع المؤسسي العربي بيعرّف بالشركة، وبيقنع التجّار بالانضمام، وبيدّي المستثمرين مكان محترم يوصلوا له.',
  },
  challenge: {
    en: 'Three audiences with different questions share one site. A shopper wants the app, a merchant wants to know what the platform does for their store, an investor wants the vision and the numbers. Give each of them a page and the site fragments; force them onto one page and nobody is served properly.',
    ar: 'ثلاث فئات بأسئلة مختلفة بيتشاركوا موقع واحد. المتسوّق عايز التطبيق، والتاجر عايز يعرف المنصّة هتعمل إيه لمتجره، والمستثمر عايز الرؤية والأرقام. لو دّيت لكل واحد صفحة، الموقع بيتفتّت؛ ولو حشرتهم في صفحة واحدة، مافيش حد بياخد حقه.',
  },
  process: [
    {
      title: {
        en: 'Gave each audience a lane, not a website',
        ar: 'دّيت لكل فئة مسار، مش موقع',
      },
      body: {
        en: 'The home page speaks to shoppers and holds both conversion actions in the header — download the app, become a partner. Merchants get a dedicated page with the full argument; investors are served by the about page plus the partner action that follows them everywhere.',
        ar: 'الصفحة الرئيسية بتخاطب المتسوّقين وبتشيل إجرائي التحويل في الهيدر — حمّل التطبيق، واستثمر معنا. التجّار ليهم صفحة مخصّصة فيها الحجّة كاملة، والمستثمرين بتخدمهم صفحة "من نحن" مع زرار الشراكة اللي ماشي معاهم في كل مكان.',
      },
    },
    {
      title: {
        en: 'Designed the RTL grid from the start',
        ar: 'صمّمت شبكة RTL من البداية',
      },
      body: {
        en: 'Navigation, cards, statistics and the footer columns all read right to left. Because the grid was built that way rather than flipped afterwards, image and text pairings sit on the correct sides and nothing needed a directional exception.',
        ar: 'التنقّل والكروت والإحصاءات وأعمدة الفوتر كلها بتتقري من اليمين للشمال. وبما إن الشبكة اتبنت كده مش اتقلبت بعدين، فأزواج الصورة والنص واقفة في جهاتها الصح ومحتاجتش أي استثناء اتجاهي.',
      },
    },
    {
      title: {
        en: 'Kept green for action and slate for authority',
        ar: 'خلّيت الأخضر للإجراء والرمادي المزرق للثقة',
      },
      body: {
        en: 'Green appears only on things you can click. Long-form sections sit on a dark slate panel that signals substance rather than sales. A visitor can therefore find the next step on any page without reading it.',
        ar: 'الأخضر بيظهر بس على الحاجات اللي تتضغط. والأقسام الطويلة بتقعد على لوحة رمادية مزرقة غامقة بتوحي بالمضمون مش بالبيع. فالزائر يقدر يلاقي الخطوة التالية في أي صفحة من غير ما يقرا.',
      },
    },
    {
      title: {
        en: 'Ordered the merchant page by decision stage',
        ar: 'رتّبت صفحة التاجر حسب مرحلة القرار',
      },
      body: {
        en: 'Benefits, then evidence, then the exhaustive feature list. A merchant scanning for thirty seconds gets the argument; one comparing platforms line by line gets the detail — from the same page, in the order those two behaviours actually occur.',
        ar: 'الفوائد، وبعدين الأدلة، وبعدين قائمة المميزات الكاملة. التاجر اللي بيتصفّح ثلاثين ثانية بياخد الحجّة، واللي بيقارن سطر بسطر بياخد التفاصيل — من نفس الصفحة وبالترتيب اللي بيحصل بيه السلوكين فعلًا.',
      },
    },
  ],
  solution: {
    en: 'A single Arabic site with three clear lanes. Shoppers land on the app, merchants get a page that argues its case in decision order, and investors find vision, mission and numbers without hunting — with one green accent marking every action across all of it.',
    ar: 'موقع عربي واحد بثلاث مسارات واضحة. المتسوّق بيوصل للتطبيق، والتاجر بياخد صفحة بتعرض الحجّة بترتيب القرار، والمستثمر بيلاقي الرؤية والرسالة والأرقام من غير تعب — بلون أخضر واحد بيعلّم كل إجراء في الموقع كله.',
  },
  highlights: [
    {
      en: 'Three audiences served from one site without fragmenting the navigation',
      ar: 'ثلاث فئات مخدومة من موقع واحد من غير تفتيت التنقّل',
    },
    {
      en: 'RTL grid designed natively, not mirrored from an English layout',
      ar: 'شبكة RTL مصمّمة أصلًا، مش معكوسة عن تخطيط إنجليزي',
    },
    {
      en: 'Merchant page sequenced by decision stage: benefits, proof, then full detail',
      ar: 'صفحة التاجر مرتّبة حسب مرحلة القرار: فوائد، ثم أدلة، ثم تفاصيل كاملة',
    },
    {
      en: 'A single accent colour reserved exclusively for actions',
      ar: 'لون تمييز واحد محجوز للإجراءات فقط',
    },
  ],
  outcome: null,
})

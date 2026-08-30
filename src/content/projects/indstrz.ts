import { defineProject } from '../schema'

export default defineProject({
  slug: 'indstrz',
  title: {
    en: 'Indstrz — Industrial B2B Platform',
    ar: 'Indstrz — منصّة صناعية B2B',
  },
  shortTitle: { en: 'Indstrz', ar: 'Indstrz' },
  tagline: {
    en: 'One design system across a web marketplace and its companion app, connecting Egyptian manufacturers to global buyers.',
    ar: 'نظام تصميم واحد يجمع منصّة ويب وتطبيق هاتف، ويصل المصانع المصرية بمشترين حول العالم.',
  },
  client: { en: 'Indstrz', ar: 'Indstrz' },
  industry: { en: 'Industrial B2B · Marketplace', ar: 'صناعة وتجارة بين الشركات · منصّة' },
  platform: 'web-mobile',
  market: { en: 'Egypt · Global', ar: 'مصر · أسواق عالمية' },
  productLanguages: ['en'],
  year: 2026,
  role: {
    en: 'UI/UX Designer — web platform and mobile app',
    ar: 'تصميم واجهات وتجربة مستخدم — منصّة الويب وتطبيق الهاتف',
  },
  tools: ['Figma', 'FigJam'],
  liveUrl: 'https://indstrz.com/en',
  tier: 1,
  featured: true,
  order: 1,
  palette: { bg: '#0A0A0A', accent: '#F5A623', fg: '#FFFFFF' },
  cover: 'indstrz/web-home',
  hero: 'indstrz/web-home',
  screens: [
    {
      image: 'indstrz/web-home-full',
      alt: {
        en: 'Indstrz web home page: hero, three-step buying process, feature grid, industrial intelligence engine and manufacturer network.',
        ar: 'الصفحة الرئيسية لمنصّة Indstrz: الواجهة الرئيسية، وخطوات الشراء الثلاث، وشبكة المصانع.',
      },
      caption: {
        en: 'The home page sets the promise in one line and answers the first buyer question immediately: how do I get from here to a quote?',
        ar: 'توضّح الصفحة الرئيسية الفكرة في سطر واحد، وتجيب فورًا عن أول سؤال يطرحه المشتري: كيف أصل من هنا إلى عرض سعر؟',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-vendors',
      alt: {
        en: 'Vendor directory with search, verification filters and vendor result cards showing location, category and verified status.',
        ar: 'دليل الموردين مع بحث وعوامل تصفية للتوثيق وبطاقات نتائج تعرض الموقع والتصنيف وحالة التوثيق.',
      },
      caption: {
        en: 'The vendor directory is the heaviest screen in the product. Verification state, location and category all had to be readable at a glance, so each card leads with the trust signal.',
        ar: 'دليل الموردين أثقل شاشات المنتج بالمعلومات. وكان لا بدّ أن تُقرأ حالة التوثيق والموقع والتصنيف بنظرة واحدة، لذا تبدأ كل بطاقة بإشارة الثقة.',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-products',
      alt: {
        en: 'Product catalogue with search, industry filter chips and product cards.',
        ar: 'كتالوج المنتجات مع بحث وشرائح تصفية حسب الصناعة وبطاقات منتجات.',
      },
      caption: {
        en: 'Catalogue filtering is grouped by industry rather than a flat list, so a buyer narrows by the language their own sector uses.',
        ar: 'تُجمَّع تصفية الكتالوج حسب الصناعة بدل قائمة مسطّحة، فيضيّق المشتري بحثه بالمصطلحات التي يستخدمها قطاعه.',
      },
    },
    {
      image: 'indstrz/app-home',
      alt: {
        en: 'Indstrz mobile app home: search, category shortcuts, featured products and explore tiles.',
        ar: 'الصفحة الرئيسية لتطبيق Indstrz: البحث، واختصارات التصنيفات، والمنتجات المميّزة.',
      },
      caption: {
        en: 'The app opens on the same promise as the web home, rebuilt for thumb reach.',
        ar: 'يفتح التطبيق على رسالة الويب نفسها، معاد بناؤها بما يناسب مدى وصول الإبهام.',
      },
    },
    {
      image: 'indstrz/app-categories',
      alt: {
        en: 'Category browser showing seven industry categories as circular icon tiles.',
        ar: 'شاشة التصنيفات، وتعرض سبع صناعات على هيئة أيقونات دائرية.',
      },
      caption: {
        en: 'Seven industries, one icon language.',
        ar: 'سبع صناعات بلغة أيقونات واحدة.',
      },
    },
    {
      image: 'indstrz/app-product',
      alt: {
        en: 'Product detail: gallery, stock state, tabbed specifications, price per unit and two calls to action.',
        ar: 'صفحة تفاصيل المنتج: معرض صور، وحالة التوفّر، وتبويبات المواصفات، والسعر، وزرّا إجراء.',
      },
      caption: {
        en: 'Tabs hold the depth; the price and the two actions stay pinned in view.',
        ar: 'تحمل التبويبات التفاصيل، بينما يبقى السعر والزرّان ظاهرَين على الدوام.',
      },
    },
    {
      image: 'indstrz/app-rfq',
      alt: {
        en: 'Request for quotation form with grouped fields, required markers, AI assistant affordance and file upload.',
        ar: 'نموذج طلب عرض سعر بحقول مجمّعة وعلامات للحقول الإلزامية ومساعد بالذكاء الاصطناعي ورفع للملفات.',
      },
      caption: {
        en: 'The RFQ is the conversion moment of the whole platform. Fields are paired by meaning, required ones are marked before the user reaches them, and the notes box offers help rather than a blank stare.',
        ar: 'طلب عرض السعر هو لحظة التحويل في المنصّة كلها. تُجمَّع الحقول حسب معناها، وتُعلَّم الإلزامية منها قبل أن يبلغها المستخدم، وتقدّم خانة الملاحظات مساعدة بدل أن تتركه أمام فراغ.',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-blog',
      alt: {
        en: 'Insights and articles page with a featured article and a filterable grid of industry posts.',
        ar: 'صفحة المقالات مع مقال مميّز وشبكة مقالات قابلة للتصفية.',
      },
      caption: {
        en: 'Editorial content earns buyer trust before the first enquiry, so it gets a real feature slot and category filters rather than a footer link.',
        ar: 'يكسب المحتوى التحريري ثقة المشتري قبل أول استفسار، لذلك نال مساحة حقيقية وعوامل تصفية بالتصنيف بدل رابط في التذييل.',
      },
    },
  ],
  overview: {
    en: 'Indstrz is a digital platform that connects Egyptian manufacturers to buyers in MENA, Africa and beyond. It runs as a web marketplace with a vendor directory, product catalogue and editorial section, plus a companion mobile app that carries the same catalogue and the request-for-quotation flow. I designed both surfaces from one system.',
    ar: 'Indstrz منصّة رقمية تربط المصانع المصرية بمشترين في الشرق الأوسط وأفريقيا وخارجهما. تعمل كمنصّة ويب تضمّ دليل موردين وكتالوج منتجات وقسم مقالات، يرافقها تطبيق هاتف يحمل الكتالوج نفسه ومسار طلب عرض السعر. صمّمتُ الواجهتين من نظام واحد.',
  },
  challenge: {
    en: 'B2B sourcing carries more information per screen than consumer shopping: certifications, minimum order quantities, unit prices, stock state, verification badges. The platform had to stay dense enough for a procurement buyer and calm enough that a first-time visitor can still find the quote button — on a laptop and on a phone.',
    ar: 'يحمل التوريد بين الشركات معلومات أكثر بكثير من التسوّق الاستهلاكي: شهادات، وحدّ أدنى للطلب، وأسعار الوحدة، وحالة التوفّر، وعلامات التوثيق. وكان على المنصّة أن تظلّ غنيّة بالمعلومات بما يكفي مسؤول المشتريات، وهادئة بما يكفي ليعثر زائر لأول مرة على زر طلب السعر — على الحاسوب وعلى الهاتف.',
  },
  process: [
    {
      title: {
        en: 'Mapped three roles before drawing a screen',
        ar: 'رسم ثلاثة أدوار قبل أي شاشة',
      },
      body: {
        en: 'Buyers, vendors and factories each enter the platform with a different question. I mapped what each one needs on their first, third and tenth visit, then let those paths decide the navigation: browse-led for buyers, profile-led for vendors.',
        ar: 'يدخل المشتري والمورّد والمصنع إلى المنصّة، كلٌّ بسؤال مختلف. رسمتُ ما يحتاجه كلٌّ منهم في زيارته الأولى والثالثة والعاشرة، وتركتُ هذه المسارات تحدّد بنية التنقّل: التصفّح أولًا للمشتري، والملف التعريفي أولًا للمورّد.',
      },
    },
    {
      title: {
        en: 'Built a dark system that survives dense data',
        ar: 'بناء نظام داكن يحتمل كثافة البيانات',
      },
      body: {
        en: 'A near-black surface with a single amber accent gave me one reliable way to mark every action. Everything else — borders, chips, secondary text — sits on a fixed opacity ramp, so a card holding eight facts still reads in one order.',
        ar: 'أتاحت لي خلفية قريبة من الأسود مع لون برتقالي واحد طريقةً واضحة لتعليم كل إجراء. أمّا سائر العناصر — الحدود والشرائح والنص الثانوي — فتسير على تدرّج شفافية ثابت، حتى تبقى البطاقة التي تحمل ثماني معلومات مقروءة بترتيب واحد.',
      },
    },
    {
      title: {
        en: 'Designed the RFQ as the product, not a form',
        ar: 'تصميم طلب عرض السعر كمنتج لا كنموذج',
      },
      body: {
        en: 'The quotation request is where the platform makes its money, so it got the most attention. Fields are paired left-to-right by relationship (quantity with unit, price with target price), the notes field offers assistance instead of an empty box, and the upload area accepts the spec sheets buyers already have.',
        ar: 'طلب عرض السعر هو موضع الربح في المنصّة، لذا نال أكبر قدر من العناية. تُقرَن الحقول حسب العلاقة بينها (الكمية مع الوحدة، والسعر مع السعر المستهدف)، وتعرض خانة الملاحظات مساعدة بدل صندوق فارغ، وتقبل منطقة الرفع ملفات المواصفات التي بحوزة المشتري أصلًا.',
      },
    },
    {
      title: {
        en: 'Kept web and app on shared components',
        ar: 'توحيد الويب والتطبيق على مكوّنات مشتركة',
      },
      body: {
        en: 'The product card, category tile, filter chip and primary button are one definition rendered at two densities. That is what let the app ship the full catalogue and RFQ without a second design language.',
        ar: 'بطاقة المنتج، وأيقونة التصنيف، وشريحة التصفية، والزر الأساسي — تعريف واحد يُعرض بكثافتين مختلفتين. وهذا ما أتاح للتطبيق أن يصدر بالكتالوج كاملًا وبطلب عرض السعر دون لغة تصميم ثانية.',
      },
    },
  ],
  solution: {
    en: 'A dark, amber-accented system that scales from a 126-result vendor directory down to a five-field mobile form. Buyers can move from a category to a product to a submitted quotation on either platform, and every component they meet on the way behaves the same in both.',
    ar: 'نظام داكن بلمسة برتقالية يمتدّ من دليل موردين يضمّ ١٢٦ نتيجة إلى نموذج على الهاتف من خمسة حقول. يستطيع المشتري الانتقال من التصنيف إلى المنتج إلى طلب سعر مُرسَل على أيٍّ من المنصّتين، ويتصرّف كل مكوّن يقابله في الطريق بالطريقة نفسها في كلتيهما.',
  },
  highlights: [
    {
      en: 'One component library serving a web marketplace and a native-feeling mobile app',
      ar: 'مكتبة مكوّنات واحدة تخدم منصّة ويب وتطبيق هاتف بإحساس أصيل',
    },
    {
      en: 'Vendor directory designed for 126+ results with verification, location and category filters',
      ar: 'دليل موردين مصمَّم لأكثر من ١٢٦ نتيجة مع عوامل تصفية للتوثيق والموقع والتصنيف',
    },
    {
      en: 'Request-for-quotation flow with grouped fields, inline guidance and spec-sheet upload',
      ar: 'مسار طلب عرض سعر بحقول مجمّعة وإرشاد داخل النموذج ورفع لملفات المواصفات',
    },
    {
      en: 'Dark interface tuned for high information density without losing action hierarchy',
      ar: 'واجهة داكنة مضبوطة لكثافة معلومات عالية دون أن تضيع أولوية الإجراءات',
    },
  ],
  outcome: null,
})

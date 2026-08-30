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
    ar: 'نظام تصميم واحد يجمع منصّة ويب وتطبيق موبايل، بيوصّل المصانع المصرية بمشترين حول العالم.',
  },
  client: { en: 'Indstrz', ar: 'Indstrz' },
  industry: { en: 'Industrial B2B · Marketplace', ar: 'صناعة وتجارة B2B · منصّة' },
  platform: 'web-mobile',
  market: { en: 'Egypt · Global', ar: 'مصر · أسواق عالمية' },
  productLanguages: ['en'],
  year: 2026,
  role: {
    en: 'UI/UX Designer — web platform and mobile app',
    ar: 'تصميم واجهات وتجربة مستخدم — منصّة الويب وتطبيق الموبايل',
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
        ar: 'الصفحة الرئيسية لمنصّة Indstrz: الواجهة، وخطوات الشراء الثلاث، وشبكة المصانع.',
      },
      caption: {
        en: 'The home page sets the promise in one line and answers the first buyer question immediately: how do I get from here to a quote?',
        ar: 'الصفحة الرئيسية بتوضّح الفكرة في سطر واحد، وبتردّ فورًا على أول سؤال بيسأله المشتري: أوصل من هنا لعرض سعر إزاي؟',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-vendors',
      alt: {
        en: 'Vendor directory with search, verification filters and vendor result cards showing location, category and verified status.',
        ar: 'دليل الموردين مع بحث وفلاتر توثيق وكروت نتائج بتعرض الموقع والتصنيف وحالة التوثيق.',
      },
      caption: {
        en: 'The vendor directory is the heaviest screen in the product. Verification state, location and category all had to be readable at a glance, so each card leads with the trust signal.',
        ar: 'دليل الموردين هو أثقل شاشة في المنتج. حالة التوثيق والموقع والتصنيف لازم تتقري بنظرة واحدة، فكل كارت بيبدأ بإشارة الثقة.',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-products',
      alt: {
        en: 'Product catalogue with search, industry filter chips and product cards.',
        ar: 'كتالوج المنتجات مع بحث وشرائح فلترة حسب الصناعة وكروت منتجات.',
      },
      caption: {
        en: 'Catalogue filtering is grouped by industry rather than a flat list, so a buyer narrows by the language their own sector uses.',
        ar: 'فلترة الكتالوج متجمّعة حسب الصناعة بدل قائمة مسطّحة، فالمشتري بيضيّق البحث بالمصطلحات اللي قطاعه بيستخدمها.',
      },
    },
    {
      image: 'indstrz/app-home',
      alt: {
        en: 'Indstrz mobile app home: search, category shortcuts, featured products and explore tiles.',
        ar: 'الصفحة الرئيسية لتطبيق Indstrz: البحث، واختصارات التصنيفات، والمنتجات المميزة.',
      },
      caption: {
        en: 'The app opens on the same promise as the web home, rebuilt for thumb reach.',
        ar: 'التطبيق بيفتح على نفس رسالة الويب، لكن معاد بناؤها لمدى الإبهام.',
      },
    },
    {
      image: 'indstrz/app-categories',
      alt: {
        en: 'Category browser showing seven industry categories as circular icon tiles.',
        ar: 'شاشة التصنيفات وبتعرض سبع صناعات على شكل أيقونات دائرية.',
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
        ar: 'صفحة تفاصيل منتج: معرض صور، وحالة التوفّر، وتبويبات المواصفات، والسعر، وزرّي إجراء.',
      },
      caption: {
        en: 'Tabs hold the depth; the price and the two actions stay pinned in view.',
        ar: 'التبويبات بتشيل التفاصيل، والسعر والزرّين فاضلين ظاهرين.',
      },
    },
    {
      image: 'indstrz/app-rfq',
      alt: {
        en: 'Request for quotation form with grouped fields, required markers, AI assistant affordance and file upload.',
        ar: 'نموذج طلب عرض سعر بحقول مجمّعة وعلامات إلزامية ومساعد ذكاء اصطناعي ورفع ملفات.',
      },
      caption: {
        en: 'The RFQ is the conversion moment of the whole platform. Fields are paired by meaning, required ones are marked before the user reaches them, and the notes box offers help rather than a blank stare.',
        ar: 'طلب عرض السعر هو لحظة التحويل في المنصّة كلها. الحقول متجمّعة حسب المعنى، والإلزامي متعلّم قبل ما المستخدم يوصله، وخانة الملاحظات بتقدّم مساعدة بدل ما تسيبه قدّام فراغ.',
      },
      feature: true,
    },
    {
      image: 'indstrz/web-blog',
      alt: {
        en: 'Insights and articles page with a featured article and a filterable grid of industry posts.',
        ar: 'صفحة المقالات مع مقال مميّز وشبكة مقالات قابلة للفلترة.',
      },
      caption: {
        en: 'Editorial content earns buyer trust before the first enquiry, so it gets a real feature slot and category filters rather than a footer link.',
        ar: 'المحتوى التحريري بيكسب ثقة المشتري قبل أول استفسار، فأخد مساحة حقيقية وفلاتر تصنيف بدل رابط في الفوتر.',
      },
    },
  ],
  overview: {
    en: 'Indstrz is a digital platform that connects Egyptian manufacturers to buyers in MENA, Africa and beyond. It runs as a web marketplace with a vendor directory, product catalogue and editorial section, plus a companion mobile app that carries the same catalogue and the request-for-quotation flow. I designed both surfaces from one system.',
    ar: 'Indstrz منصّة رقمية بتربط المصانع المصرية بمشترين في الشرق الأوسط وأفريقيا وخارجها. بتشتغل كمنصّة ويب فيها دليل موردين وكتالوج منتجات وقسم مقالات، ومعاها تطبيق موبايل بيشيل نفس الكتالوج ومسار طلب عرض السعر. صمّمت الاتنين من نظام واحد.',
  },
  challenge: {
    en: 'B2B sourcing carries more information per screen than consumer shopping: certifications, minimum order quantities, unit prices, stock state, verification badges. The platform had to stay dense enough for a procurement buyer and calm enough that a first-time visitor can still find the quote button — on a laptop and on a phone.',
    ar: 'التوريد بين الشركات بيحمل معلومات أكتر بكتير من التسوّق العادي: شهادات، وحد أدنى للطلب، وأسعار الوحدة، وحالة التوفّر، وعلامات التوثيق. المنصّة كان لازم تفضل غنية بالمعلومة كفاية لمسؤول المشتريات، وهادية كفاية إن زائر لأول مرة يلاقي زرار طلب السعر — على اللابتوب وعلى الموبايل.',
  },
  process: [
    {
      title: {
        en: 'Mapped three roles before drawing a screen',
        ar: 'رسمت ثلاث أدوار قبل أي شاشة',
      },
      body: {
        en: 'Buyers, vendors and factories each enter the platform with a different question. I mapped what each one needs on their first, third and tenth visit, then let those paths decide the navigation: browse-led for buyers, profile-led for vendors.',
        ar: 'المشتري والمورّد والمصنع، كل واحد بيدخل المنصّة بسؤال مختلف. رسمت محتاج إيه كل واحد في أول زيارة وتالت وعاشر زيارة، وسبت المسارات دي هي اللي تحدّد التنقّل: تصفّح أولًا للمشتري، وملف تعريفي أولًا للمورّد.',
      },
    },
    {
      title: {
        en: 'Built a dark system that survives dense data',
        ar: 'بنيت نظامًا داكنًا يتحمّل كثافة البيانات',
      },
      body: {
        en: 'A near-black surface with a single amber accent gave me one reliable way to mark every action. Everything else — borders, chips, secondary text — sits on a fixed opacity ramp, so a card holding eight facts still reads in one order.',
        ar: 'خلفية قريبة من الأسود مع لون برتقالي واحد أدّولي طريقة واحدة واضحة أعلّم بيها كل إجراء. وكل حاجة تانية — الحدود والشرائح والنص الثانوي — ماشية على تدرّج شفافية ثابت، فالكارت اللي فيه ثمن معلومات لسه بيتقري بترتيب واحد.',
      },
    },
    {
      title: {
        en: 'Designed the RFQ as the product, not a form',
        ar: 'صمّمت طلب عرض السعر كمنتج، مش كنموذج',
      },
      body: {
        en: 'The quotation request is where the platform makes its money, so it got the most attention. Fields are paired left-to-right by relationship (quantity with unit, price with target price), the notes field offers assistance instead of an empty box, and the upload area accepts the spec sheets buyers already have.',
        ar: 'طلب عرض السعر هو مكان الربح في المنصّة، فأخد أكبر اهتمام. الحقول متجوّزة حسب العلاقة بينها (الكمية مع الوحدة، والسعر مع السعر المستهدف)، وخانة الملاحظات بتعرض مساعدة بدل صندوق فاضي، ومنطقة الرفع بتقبل ملفات المواصفات اللي المشتري معاه أصلًا.',
      },
    },
    {
      title: {
        en: 'Kept web and app on shared components',
        ar: 'خلّيت الويب والتطبيق على مكوّنات مشتركة',
      },
      body: {
        en: 'The product card, category tile, filter chip and primary button are one definition rendered at two densities. That is what let the app ship the full catalogue and RFQ without a second design language.',
        ar: 'كارت المنتج، وأيقونة التصنيف، وشريحة الفلترة، والزر الأساسي — تعريف واحد بيتعرض بكثافتين. وده اللي خلّى التطبيق يطلع بالكتالوج كامل وطلب عرض السعر من غير لغة تصميم تانية.',
      },
    },
  ],
  solution: {
    en: 'A dark, amber-accented system that scales from a 126-result vendor directory down to a five-field mobile form. Buyers can move from a category to a product to a submitted quotation on either platform, and every component they meet on the way behaves the same in both.',
    ar: 'نظام داكن بلمسة برتقالية بيتمدّد من دليل موردين فيه ١٢٦ نتيجة لحد نموذج موبايل من خمس حقول. المشتري يقدر يتحرّك من التصنيف للمنتج لطلب سعر مُرسل على أي من المنصّتين، وكل مكوّن بيقابله في الطريق بيتصرّف بنفس الشكل في الاتنين.',
  },
  highlights: [
    {
      en: 'One component library serving a web marketplace and a native-feeling mobile app',
      ar: 'مكتبة مكوّنات واحدة بتخدم منصّة ويب وتطبيق موبايل بإحساس أصلي',
    },
    {
      en: 'Vendor directory designed for 126+ results with verification, location and category filters',
      ar: 'دليل موردين مصمّم لأكتر من ١٢٦ نتيجة مع فلاتر توثيق وموقع وتصنيف',
    },
    {
      en: 'Request-for-quotation flow with grouped fields, inline guidance and spec-sheet upload',
      ar: 'مسار طلب عرض سعر بحقول مجمّعة وإرشاد داخل النموذج ورفع ملفات المواصفات',
    },
    {
      en: 'Dark interface tuned for high information density without losing action hierarchy',
      ar: 'واجهة داكنة مضبوطة لكثافة معلومات عالية من غير ما تضيع أولوية الإجراءات',
    },
  ],
  outcome: null,
})

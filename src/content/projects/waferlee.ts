import { defineProject } from '../schema'

export default defineProject({
  slug: 'waferlee',
  title: {
    en: 'Waferlee — Deals & Coupons Community',
    ar: 'وفّرلي — مجتمع العروض والكوبونات',
  },
  shortTitle: { en: 'Waferlee', ar: 'وفّرلي' },
  tagline: {
    en: 'A community deals board where the crowd decides what rises — so the interface has to make voting, freshness and expiry impossible to miss.',
    ar: 'لوحة عروض مجتمعية يقرّر جمهورها ما يتصدّر — لذا على الواجهة أن تجعل التصويت والحداثة وانتهاء الصلاحية مستحيلة الإغفال.',
  },
  client: { en: 'Waferlee', ar: 'وفّرلي' },
  industry: { en: 'E-commerce · Community', ar: 'تجارة إلكترونية · مجتمع' },
  platform: 'web',
  market: { en: 'Middle East', ar: 'الشرق الأوسط' },
  productLanguages: ['en'],
  year: 2025,
  role: {
    en: 'UI/UX Designer — web platform and admin dashboard',
    ar: 'تصميم واجهات وتجربة مستخدم — منصّة الويب ولوحة التحكّم',
  },
  tools: ['Figma'],
  liveUrl: 'https://waferlee.ae/',
  tier: 2,
  featured: false,
  order: 6,
  palette: { bg: '#2B2B2B', accent: '#6FC1B0', fg: '#FFFFFF' },
  cover: 'waferlee/home',
  hero: 'waferlee/home',
  screens: [
    {
      image: 'waferlee/home-full',
      alt: {
        en: 'Waferlee home: top-deals ticker, welcome banner, search with filters, sort tabs, deal grid and popular coupons.',
        ar: 'الصفحة الرئيسية: شريط أفضل العروض، ولافتة ترحيب، وبحث بعوامل تصفية، وتبويبات ترتيب، وشبكة عروض، وكوبونات شائعة.',
      },
      caption: {
        en: 'Sort tabs — latest, hottest, ending soon, by category — are the real navigation of a deals site. They sit above the grid where a returning visitor expects them.',
        ar: 'تبويبات الترتيب — الأحدث والأكثر رواجًا وما يوشك على الانتهاء وحسب التصنيف — هي التنقّل الحقيقي في موقع عروض. وموضعها فوق الشبكة حيث يتوقّعها الزائر العائد.',
      },
      feature: true,
    },
    {
      image: 'waferlee/deals',
      alt: {
        en: 'All deals page: search, filter button, sort control, deal cards with discount badges and heat counters, plus a hot-offers sidebar.',
        ar: 'صفحة جميع العروض: بحث، وزر تصفية، وأداة ترتيب، وبطاقات عروض بشارات خصم وعدّادات رواج، وشريط جانبي للعروض الرائجة.',
      },
      caption: {
        en: 'Each card carries six signals at once — discount, heat score, price, comments, date, and whether it has expired. Expiry is marked in place rather than removing the deal, because knowing an offer just ended is still useful.',
        ar: 'تحمل كل بطاقة ستّ إشارات في آنٍ واحد: الخصم، ودرجة الرواج، والسعر، وعدد التعليقات، والتاريخ، وما إذا كان العرض قد انتهى. ويُعلَّم انتهاء الصلاحية في موضعه بدل حذف العرض، لأن معرفة أن عرضًا انتهى للتوّ معلومة مفيدة كذلك.',
      },
      feature: true,
    },
    {
      image: 'waferlee/signin',
      alt: {
        en: 'Login screen with tabbed log-in and register, over an animated starfield background.',
        ar: 'شاشة الدخول بتبويبين لتسجيل الدخول وإنشاء الحساب، فوق خلفية نجوم متحرّكة.',
      },
      caption: {
        en: 'Log in and register share one card with tabs, so a visitor who guessed wrong switches without losing the page.',
        ar: 'يجتمع تسجيل الدخول وإنشاء الحساب في بطاقة واحدة بتبويبين، فيبدّل الزائر الذي اختار خطأً دون أن يفقد الصفحة.',
      },
    },
  ],
  overview: {
    en: 'Waferlee is a community platform where members post deals and coupons and vote them up. I designed the public web experience: the deal feed, browsing and filtering, the deal card system, and the account entry.',
    ar: 'وفّرلي منصّة مجتمعية ينشر فيها الأعضاء عروضًا وكوبونات ويصوّتون عليها. صمّمتُ تجربة الويب العامة: خلاصة العروض، والتصفّح والتصفية، ونظام بطاقة العرض، ومدخل الحساب.',
  },
  challenge: {
    en: 'A deal is only useful while it lasts. The card had to show discount, community heat, price, comment count, posting date and expiry state all at once — and stay readable in a grid of dozens.',
    ar: 'لا يفيد العرض إلا ما دام ساريًا. وكان على البطاقة أن تعرض الخصم ودرجة الرواج والسعر وعدد التعليقات وتاريخ النشر وحالة الانتهاء في آنٍ واحد، وأن تبقى مقروءة وسط شبكة من عشرات البطاقات.',
  },
  process: [],
  solution: {
    en: 'A dark card system with a fixed reading order and one mint accent for actions. Discount sits top-left as the hook, heat and price take the middle, and metadata drops to the base — so scanning a grid never means re-learning the card.',
    ar: 'نظام بطاقات داكن بترتيب قراءة ثابت ولون نعناعي واحد للإجراءات. يتصدّر الخصمُ البطاقةَ بوصفه الخطّاف، ويتوسّطها الرواج والسعر، وتستقرّ البيانات الثانوية أسفلها — فلا يتطلّب مسح الشبكة إعادة تعلّم البطاقة في كل مرة.',
  },
  highlights: [
    {
      en: 'Deal card carrying six signals in a fixed reading order',
      ar: 'بطاقة عرض تحمل ستّ إشارات بترتيب قراءة ثابت',
    },
    {
      en: 'Expired deals marked in place instead of hidden',
      ar: 'العروض المنتهية مُعلَّمة في موضعها بدل إخفائها',
    },
    {
      en: 'Sort tabs treated as primary navigation, not a secondary control',
      ar: 'تبويبات الترتيب معامَلة بوصفها تنقّلًا أساسيًّا لا أداة ثانوية',
    },
    {
      en: 'Combined log-in and register card to recover from a wrong guess',
      ar: 'بطاقة واحدة لتسجيل الدخول وإنشاء الحساب تصحّح الاختيار الخطأ',
    },
  ],
  outcome: null,
})

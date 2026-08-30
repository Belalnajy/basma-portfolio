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
    ar: 'لوحة عروض مجتمعية الجمهور هو اللي بيقرّر فيها إيه اللي يطلع فوق — فالواجهة لازم تخلّي التصويت والحداثة وانتهاء الصلاحية مستحيل تفوت.',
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
        ar: 'الصفحة الرئيسية: شريط أفضل العروض، وبانر ترحيب، وبحث بفلاتر، وتبويبات ترتيب، وشبكة عروض، وكوبونات شائعة.',
      },
      caption: {
        en: 'Sort tabs — latest, hottest, ending soon, by category — are the real navigation of a deals site. They sit above the grid where a returning visitor expects them.',
        ar: 'تبويبات الترتيب — الأحدث والأكثر رواجًا وينتهي قريبًا وحسب التصنيف — هي التنقّل الحقيقي في موقع عروض. وموقعها فوق الشبكة مكان ما الزائر العائد بيتوقّعها.',
      },
      feature: true,
    },
    {
      image: 'waferlee/deals',
      alt: {
        en: 'All deals page: search, filter button, sort control, deal cards with discount badges and heat counters, plus a hot-offers sidebar.',
        ar: 'صفحة كل العروض: بحث، وزر فلترة، وأداة ترتيب، وكروت عروض بشارات خصم وعدّادات رواج، وشريط جانبي للعروض الساخنة.',
      },
      caption: {
        en: 'Each card carries six signals at once — discount, heat score, price, comments, date, and whether it has expired. Expiry is marked in place rather than removing the deal, because knowing an offer just ended is still useful.',
        ar: 'كل كارت بيشيل ست إشارات في وقت واحد — الخصم، ودرجة الرواج، والسعر، والتعليقات، والتاريخ، وهل انتهى ولا لأ. وانتهاء الصلاحية بيتعلّم في مكانه بدل حذف العرض، لأن معرفة إن عرض لسه خالص برضه معلومة مفيدة.',
      },
      feature: true,
    },
    {
      image: 'waferlee/signin',
      alt: {
        en: 'Login screen with tabbed log-in and register, over an animated starfield background.',
        ar: 'شاشة الدخول بتبويبين للدخول والتسجيل، فوق خلفية نجوم متحرّكة.',
      },
      caption: {
        en: 'Log in and register share one card with tabs, so a visitor who guessed wrong switches without losing the page.',
        ar: 'الدخول والتسجيل في كارت واحد بتبويبين، فالزائر اللي اختار غلط بيبدّل من غير ما يخسر الصفحة.',
      },
    },
  ],
  overview: {
    en: 'Waferlee is a community platform where members post deals and coupons and vote them up. I designed the public web experience: the deal feed, browsing and filtering, the deal card system, and the account entry.',
    ar: 'وفّرلي منصّة مجتمعية الأعضاء بينشروا فيها عروض وكوبونات ويصوّتوا عليها. صمّمت تجربة الويب العامة: خلاصة العروض، والتصفّح والفلترة، ونظام كارت العرض، ومدخل الحساب.',
  },
  challenge: {
    en: 'A deal is only useful while it lasts. The card had to show discount, community heat, price, comment count, posting date and expiry state all at once — and stay readable in a grid of dozens.',
    ar: 'العرض مفيد طول ما هو ساري. الكارت كان لازم يعرض الخصم ودرجة الرواج والسعر وعدد التعليقات وتاريخ النشر وحالة الانتهاء في وقت واحد — ويفضل مقروء وسط شبكة من عشرات الكروت.',
  },
  process: [],
  solution: {
    en: 'A dark card system with a fixed reading order and one mint accent for actions. Discount sits top-left as the hook, heat and price take the middle, and metadata drops to the base — so scanning a grid never means re-learning the card.',
    ar: 'نظام كروت داكن بترتيب قراءة ثابت ولون نعناعي واحد للإجراءات. الخصم فوق كخطّاف، والرواج والسعر في النص، والبيانات الثانوية تحت — فمسح الشبكة ما بيتطلّبش إعادة تعلّم الكارت في كل مرة.',
  },
  highlights: [
    {
      en: 'Deal card carrying six signals in a fixed reading order',
      ar: 'كارت عرض بيشيل ست إشارات بترتيب قراءة ثابت',
    },
    {
      en: 'Expired deals marked in place instead of hidden',
      ar: 'العروض المنتهية متعلّمة في مكانها بدل إخفائها',
    },
    {
      en: 'Sort tabs treated as primary navigation, not a secondary control',
      ar: 'تبويبات الترتيب معامَلة كتنقّل أساسي مش أداة ثانوية',
    },
    {
      en: 'Combined log-in and register card to recover from a wrong guess',
      ar: 'كارت واحد للدخول والتسجيل بيصلّح الاختيار الغلط',
    },
  ],
  outcome: null,
})

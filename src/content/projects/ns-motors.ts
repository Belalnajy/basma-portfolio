import { defineProject } from '../schema'

export default defineProject({
  slug: 'ns-motors',
  title: {
    en: 'NS Motors — Luxury Car Marketplace',
    ar: 'موتـرز — سوق السيارات الفاخرة',
  },
  shortTitle: { en: 'NS Motors', ar: 'موتـرز' },
  tagline: {
    en: 'An Arabic marketplace for new, used and certified luxury cars, where filtering has to feel as premium as the inventory.',
    ar: 'سوق عربي للسيارات الفاخرة الجديدة والمستعملة والمعتمدة، تليق فيه تجربة التصفية بفخامة المعروض.',
  },
  client: { en: 'NS Motors', ar: 'موتـرز' },
  industry: { en: 'Automotive · Marketplace', ar: 'سيارات · منصّة بيع' },
  platform: 'web',
  market: { en: 'Saudi Arabia · Middle East', ar: 'السعودية · الشرق الأوسط' },
  productLanguages: ['ar'],
  year: null,
  role: {
    en: 'UI/UX Designer — web platform',
    ar: 'تصميم واجهات وتجربة مستخدم — منصّة ويب',
  },
  tools: ['Figma'],
  liveUrl: 'https://motorksa.org/',
  tier: 2,
  featured: false,
  order: 5,
  palette: { bg: '#0B1220', accent: '#7CC4FF', fg: '#FFFFFF' },
  cover: 'ns-motors/register',
  screens: [
    {
      image: 'ns-motors/home',
      alt: {
        en: 'NS Motors home page: search hero over a car image, condition cards, popular brands grid, trust statistics and a sell-your-car section.',
        ar: 'الصفحة الرئيسية: شريط بحث فوق صورة سيارة، وبطاقات لحالة السيارة، وشبكة العلامات التجارية، وإحصاءات الثقة، وقسم بيع سيارتك.',
      },
      caption: {
        en: 'A car search has five variables — brand, condition, type, price, year. Putting them in one hero bar means nobody has to learn the filter panel before their first result.',
        ar: 'يقوم البحث عن سيارة على خمسة متغيّرات: العلامة والحالة والنوع والسعر وسنة الصنع. وجمعها في شريط واحد يعني أن لا أحد مضطرّ إلى تعلّم لوحة التصفية قبل أول نتيجة.',
      },
      feature: true,
    },
    {
      image: 'ns-motors/register',
      alt: {
        en: 'Split-screen registration: a dark car photograph on one side, the account form on the other.',
        ar: 'شاشة تسجيل مقسومة: صورة سيارة داكنة في جهة، ونموذج الحساب في الجهة الأخرى.',
      },
      caption: {
        en: 'The split-screen keeps the product visible during the least enjoyable step. Phone numbers get an inline format hint rather than a validation error after submitting.',
        ar: 'تُبقي الشاشة المقسومة المنتج ظاهرًا أثناء أقلّ الخطوات متعة. ويأخذ رقم الجوال تلميحًا لصيغته داخل الحقل بدل رسالة خطأ بعد الإرسال.',
      },
    },
    {
      image: 'ns-motors/contact',
      alt: {
        en: 'Contact page with email, address and working-hours cards beside a message form.',
        ar: 'صفحة التواصل ببطاقات البريد والعنوان وساعات العمل إلى جانب نموذج الرسالة.',
      },
      caption: {
        en: 'Direct channels sit beside the form, not under it — a buyer with a question about a specific car would rather call than type.',
        ar: 'قنوات التواصل المباشر إلى جانب النموذج لا تحته — فالمشتري الذي لديه سؤال عن سيارة بعينها يفضّل الاتصال على الكتابة.',
      },
    },
  ],
  overview: {
    en: 'NS Motors is an Arabic marketplace for luxury cars — new, used and certified pre-owned. I designed the public platform: search and discovery, brand and condition browsing, the account flow, and contact.',
    ar: 'موتـرز سوق عربي للسيارات الفاخرة، جديدة ومستعملة ومعتمدة. صمّمتُ المنصّة العامة: البحث والاستكشاف، والتصفّح حسب العلامة والحالة، ومسار الحساب، وصفحة التواصل.',
  },
  challenge: {
    en: 'Luxury inventory needs a dark, restrained interface, but car search is a filter-heavy task. The design had to carry five search variables and a full brand grid without the page turning into a control panel.',
    ar: 'يتطلّب المعروض الفاخر واجهة داكنة متحفّظة، غير أن البحث عن سيارة مهمّة مثقلة بعوامل التصفية. وكان على التصميم أن يحمل خمسة متغيّرات بحث وشبكة علامات كاملة دون أن تتحوّل الصفحة إلى لوحة تحكّم.',
  },
  process: [],
  solution: {
    en: 'A deep navy interface with a single sky-blue accent for navigation and red reserved for commitment actions. Search consolidates into one hero bar, and browsing by condition or brand gives buyers who do not know their filters a way in.',
    ar: 'واجهة كحلية داكنة بلون سماوي واحد للتنقّل، والأحمر محجوز لإجراءات الالتزام. يتجمّع البحث في شريط واحد، ويمنح التصفّح حسب الحالة أو العلامة مدخلًا للمشتري الذي لم يحدّد معايير تصفيته بعد.',
  },
  highlights: [
    {
      en: 'Five-variable car search consolidated into a single hero bar',
      ar: 'بحث بخمسة متغيّرات متجمّع في شريط واحد',
    },
    {
      en: 'Browse-by-condition and browse-by-brand entry points for undecided buyers',
      ar: 'مداخل تصفّح حسب الحالة والعلامة للمشتري الذي لم يحسم اختياره بعد',
    },
    {
      en: 'Split-screen account flow that keeps the product on screen',
      ar: 'مسار حساب بشاشة مقسومة تُبقي المنتج ظاهرًا',
    },
    {
      en: 'Dark RTL layout with sky-blue navigation and red reserved for commitment',
      ar: 'تخطيط عربي داكن بأزرق سماوي للتنقّل وأحمر محجوز لإجراءات الالتزام',
    },
  ],
  outcome: null,
})

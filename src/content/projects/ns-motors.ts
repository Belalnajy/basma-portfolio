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
    ar: 'سوق عربي للسيارات الفاخرة الجديدة والمستعملة والمصدوقة، والفلترة فيه لازم تبقى فخمة قد المعروض.',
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
        ar: 'الصفحة الرئيسية: واجهة بحث فوق صورة سيارة، وكروت حالة السيارة، وشبكة الماركات، وإحصاءات الثقة، وقسم بيع سيارتك.',
      },
      caption: {
        en: 'A car search has five variables — brand, condition, type, price, year. Putting them in one hero bar means nobody has to learn the filter panel before their first result.',
        ar: 'البحث عن سيارة فيه خمس متغيّرات — الماركة والحالة والنوع والسعر والسنة. جمعهم في شريط واحد معناه إن محدش محتاج يتعلّم لوحة الفلاتر قبل أول نتيجة.',
      },
      feature: true,
    },
    {
      image: 'ns-motors/register',
      alt: {
        en: 'Split-screen registration: a dark car photograph on one side, the account form on the other.',
        ar: 'شاشة تسجيل مقسومة: صورة سيارة داكنة في جهة، ونموذج الحساب في الجهة التانية.',
      },
      caption: {
        en: 'The split-screen keeps the product visible during the least enjoyable step. Phone numbers get an inline format hint rather than a validation error after submitting.',
        ar: 'الشاشة المقسومة بتخلّي المنتج ظاهر أثناء أقل خطوة متعة. ورقم الجوال بياخد تلميح للصيغة داخل الحقل بدل رسالة خطأ بعد الإرسال.',
      },
    },
    {
      image: 'ns-motors/contact',
      alt: {
        en: 'Contact page with email, address and working-hours cards beside a message form.',
        ar: 'صفحة تواصل معنا بكروت البريد والعنوان وساعات العمل جنب نموذج الرسالة.',
      },
      caption: {
        en: 'Direct channels sit beside the form, not under it — a buyer with a question about a specific car would rather call than type.',
        ar: 'قنوات التواصل المباشر جنب النموذج مش تحته — المشتري اللي عنده سؤال عن سيارة معيّنة بيفضّل يتّصل بدل ما يكتب.',
      },
    },
  ],
  overview: {
    en: 'NS Motors is an Arabic marketplace for luxury cars — new, used and certified pre-owned. I designed the public platform: search and discovery, brand and condition browsing, the account flow, and contact.',
    ar: 'موتـرز سوق عربي للسيارات الفاخرة — جديدة ومستعملة ومصدوقة. صمّمت المنصّة العامة: البحث والاستكشاف، والتصفّح حسب الماركة والحالة، ومسار الحساب، وصفحة التواصل.',
  },
  challenge: {
    en: 'Luxury inventory needs a dark, restrained interface, but car search is a filter-heavy task. The design had to carry five search variables and a full brand grid without the page turning into a control panel.',
    ar: 'المعروض الفاخر محتاج واجهة داكنة ومتحفّظة، لكن البحث عن سيارة مهمة مليانة فلاتر. التصميم كان لازم يشيل خمس متغيّرات بحث وشبكة ماركات كاملة من غير ما الصفحة تبقى لوحة تحكّم.',
  },
  process: [],
  solution: {
    en: 'A deep navy interface with a single sky-blue accent for navigation and red reserved for commitment actions. Search consolidates into one hero bar, and browsing by condition or brand gives buyers who do not know their filters a way in.',
    ar: 'واجهة كحلية غامقة بلون سماوي واحد للتنقّل، والأحمر محجوز لإجراءات الالتزام. البحث متجمّع في شريط واحد، والتصفّح حسب الحالة أو الماركة بيدّي مدخل للمشتري اللي مش عارف يفلتر.',
  },
  highlights: [
    {
      en: 'Five-variable car search consolidated into a single hero bar',
      ar: 'بحث بخمس متغيّرات متجمّع في شريط واحد',
    },
    {
      en: 'Browse-by-condition and browse-by-brand entry points for undecided buyers',
      ar: 'مداخل تصفّح حسب الحالة والماركة للمشتري اللي لسه مش محدّد',
    },
    {
      en: 'Split-screen account flow that keeps the product on screen',
      ar: 'مسار حساب بشاشة مقسومة بيخلّي المنتج ظاهر',
    },
    {
      en: 'Dark RTL layout with sky-blue navigation and red reserved for commitment',
      ar: 'تخطيط داكن RTL بأزرق سماوي للتنقّل وأحمر محجوز للالتزام',
    },
  ],
  outcome: null,
})

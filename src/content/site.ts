import { siteSchema, type Site } from './schema'

/**
 * Every fact here comes from the designer's own material (certificates and
 * contact details). Items she still owes are marked `TODO:` in TODO.md — the
 * placeholder copy below is deliberately neutral and claims nothing untrue.
 */
const site: Site = siteSchema.parse({
  name: 'Basma El-Wazzan',
  displayName: {
    en: 'Basma El-Wazzan',
    ar: 'بسمة الوزان',
  },
  role: {
    en: 'UI/UX Designer',
    ar: 'مصمّمة واجهات وتجربة مستخدم',
  },
  location: {
    en: 'Egypt · Working remotely',
    ar: 'مصر · أعمل عن بُعد',
  },
  email: 'bassmawazzan@gmail.com',
  availability: {
    en: 'Open to new projects',
    ar: 'متاحة لمشاريع جديدة',
  },
  socials: [
    {
      id: 'behance',
      label: 'Behance',
      url: 'https://www.behance.net/bassmaelwazzan',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/basmaelwazzan/',
    },
  ],
  bio: {
    short: {
      en: 'I design interfaces for web and mobile products — most of them bilingual, built to read as naturally in Arabic as they do in English.',
      ar: 'بصمّم واجهات لمنتجات ويب وموبايل — أغلبها ثنائي اللغة، ومبني عشان يُقرأ بالعربية بنفس سلاسة الإنجليزية.',
    },
    long: [
      {
        en: 'I am a UI/UX designer working on web and mobile products across the MENA region. My work covers the full interface: information architecture, user flows, design systems, and the high-fidelity screens teams actually build from.',
        ar: 'مصمّمة واجهات وتجربة مستخدم، بشتغل على منتجات ويب وموبايل في منطقة الشرق الأوسط وشمال أفريقيا. شغلي بيغطي الواجهة كاملة: هيكلة المعلومات، ومسارات المستخدم، وأنظمة التصميم، والشاشات النهائية اللي الفرق بتنفّذ منها.',
      },
      {
        en: 'Most of the products I design ship in Arabic, and several ship in Arabic and English at once. That means treating right-to-left as a first-class layout — not a mirrored afterthought — and choosing type, spacing, and rhythm that hold up in both scripts.',
        ar: 'أغلب المنتجات اللي بصمّمها بتشتغل بالعربية، وكذا واحد منها بيشتغل بالعربية والإنجليزية في نفس الوقت. ده معناه إن الاتجاه من اليمين لليسار يبقى تصميم أساسي — مش نسخة معكوسة اتعملت في الآخر — واختيار خطوط ومسافات وإيقاع يشتغلوا صح في الكتابتين.',
      },
      {
        en: 'I completed the UI/UX Design track at ITI (Information Technology Institute) and am an IBM-certified Enterprise Design Thinking Practitioner. I lean on that framing constantly: understand the problem before drawing the screen.',
        ar: 'أنهيت مسار تصميم واجهات وتجربة المستخدم في معهد تكنولوجيا المعلومات (ITI)، ومعتمدة من IBM كممارِسة للتفكير التصميمي المؤسسي. وبستند على الإطار ده باستمرار: افهم المشكلة الأول، وبعدين ارسم الشاشة.',
      },
    ],
  },
  capabilities: [
    { en: 'UI Design', ar: 'تصميم واجهات' },
    { en: 'UX Research', ar: 'بحث المستخدم' },
    { en: 'Design Systems', ar: 'أنظمة تصميم' },
    { en: 'Prototyping', ar: 'نماذج تفاعلية' },
    { en: 'Arabic & RTL Design', ar: 'تصميم عربي و RTL' },
    { en: 'Mobile Apps', ar: 'تطبيقات موبايل' },
    { en: 'Web Platforms', ar: 'منصّات ويب' },
    { en: 'Design Thinking', ar: 'التفكير التصميمي' },
  ],
  // TODO: confirm the real toolset with the designer.
  tools: [
    'Figma',
    'FigJam',
    'Adobe XD',
    'Illustrator',
    'Photoshop',
    'Notion',
    'Maze',
  ],
  certifications: [
    {
      id: 'iti-uiux',
      title: {
        en: 'UI/UX Design Track — Certificate of Completion',
        ar: 'مسار تصميم واجهات وتجربة المستخدم — شهادة إتمام',
      },
      issuer: {
        en: 'ITI · Information Technology Institute',
        ar: 'معهد تكنولوجيا المعلومات (ITI)',
      },
      issuedOn: {
        en: 'March – July 2025',
        ar: 'مارس – يوليو ٢٠٢٥',
      },
      verifyUrl: null,
      asset: '/docs/iti-uiux-track-certificate.jpg',
    },
    {
      id: 'ibm-edt',
      title: {
        en: 'Enterprise Design Thinking Practitioner',
        ar: 'ممارِسة التفكير التصميمي المؤسسي',
      },
      issuer: { en: 'IBM', ar: 'IBM' },
      issuedOn: { en: 'June 2025', ar: 'يونيو ٢٠٢٥' },
      verifyUrl:
        'https://www.credly.com/badges/23cf9ef8-dbf4-4048-8b61-dbb6a8548c7b',
      asset: '/docs/ibm-design-thinking-certificate.jpg',
    },
  ],
  approach: [
    {
      title: { en: 'Understand', ar: 'أفهم' },
      body: {
        en: 'Start with the business and the people using it. Who is on each side of this product, what are they actually trying to finish, and where does the current path break down?',
        ar: 'أبدأ من طبيعة الشغل ومن الناس اللي هتستخدمه. مين على كل طرف من المنتج ده، وإيه اللي عايزين يخلّصوه فعلًا، وفين المسار الحالي بيقف بيهم؟',
      },
    },
    {
      title: { en: 'Define', ar: 'أحدّد' },
      body: {
        en: 'Turn that into structure: the flows, the screen inventory, the hierarchy of every decision on a page. Most interface problems are structure problems wearing a visual costume.',
        ar: 'أحوّل ده لهيكل: المسارات، وقائمة الشاشات، وترتيب أهمية كل قرار في الصفحة. أغلب مشاكل الواجهات هي مشاكل هيكل لابسة شكل بصري.',
      },
    },
    {
      title: { en: 'Design', ar: 'أصمّم' },
      body: {
        en: 'Build the system before the pages — type scale, spacing, colour roles, components — then compose screens from it so the product stays consistent as it grows.',
        ar: 'أبني النظام قبل الصفحات — مقياس الخط، والمسافات، وأدوار الألوان، والمكوّنات — وبعدين أركّب الشاشات منه، عشان المنتج يفضل متّسق وهو بيكبر.',
      },
    },
    {
      title: { en: 'Validate', ar: 'أتحقّق' },
      body: {
        en: 'Prototype the risky parts and put them in front of people. Check the flow in both languages, on real screen sizes, before it reaches development.',
        ar: 'أعمل نموذج تفاعلي للأجزاء الحسّاسة وأحطّه قدّام ناس حقيقية. أراجع المسار باللغتين وعلى مقاسات شاشات حقيقية، قبل ما يوصل للتطوير.',
      },
    },
  ],
})

export default site

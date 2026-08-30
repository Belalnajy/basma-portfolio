import { siteSchema, type Site } from './schema'

/**
 * Every fact here comes from the designer's CV (Basma-ELWazzan-CV.pdf) and her
 * certificates. Nothing is inferred — see TODO.md for the few items still
 * outstanding.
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
    en: 'Alexandria, Egypt · Working remotely',
    ar: 'الإسكندرية، مصر · أعمل عن بُعد',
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
      en: 'UI/UX designer with a background in Management Information Systems. I design intuitive, visually engaging interfaces for web and mobile — most of them bilingual, built to read as naturally in Arabic as in English.',
      ar: 'مصمّمة واجهات وتجربة مستخدم، وخلفيتي نظم معلومات إدارية. بصمّم واجهات واضحة وجذّابة للويب والموبايل — أغلبها ثنائي اللغة، ومبني عشان يُقرأ بالعربية بنفس سلاسة الإنجليزية.',
    },
    long: [
      {
        en: 'I am a UI/UX designer based in Alexandria, working remotely on web and mobile products across Egypt and the Gulf. My work covers the full interface: research and user flows, information architecture, design systems, and the high-fidelity screens teams build from.',
        ar: 'مصمّمة واجهات وتجربة مستخدم، مقيمة في الإسكندرية وبشتغل عن بُعد على منتجات ويب وموبايل في مصر والخليج. شغلي بيغطي الواجهة كاملة: البحث ومسارات المستخدم، وهيكلة المعلومات، وأنظمة التصميم، والشاشات النهائية اللي الفرق بتنفّذ منها.',
      },
      {
        en: 'My degree is in Management Information Systems, which is where the habit comes from: look at the business process before the screen. Most of what I design is data-heavy — marketplaces, booking flows, dashboards, academic submission systems — where the hard part is structure, not decoration.',
        ar: 'دراستي في نظم المعلومات الإدارية، ومن هنا جت العادة: أبص على العملية نفسها قبل الشاشة. وأغلب اللي بصمّمه مليان بيانات — منصّات بيع، ومسارات حجز، ولوحات تحكّم، وأنظمة نشر أكاديمي — والجزء الصعب فيه هو الهيكل مش الزخرفة.',
      },
      {
        en: 'Most of the products I design ship in Arabic, and several ship in Arabic and English at once. That means treating right-to-left as a first-class layout — not a mirrored afterthought — and choosing type, spacing, and rhythm that hold up in both scripts.',
        ar: 'أغلب المنتجات اللي بصمّمها بتشتغل بالعربية، وكذا واحد منها بيشتغل بالعربية والإنجليزية في نفس الوقت. ده معناه إن الاتجاه من اليمين لليسار يبقى تصميم أساسي — مش نسخة معكوسة اتعملت في الآخر — واختيار خطوط ومسافات وإيقاع يشتغلوا صح في الكتابتين.',
      },
      {
        en: 'I trained at ITI (Information Technology Institute) on their intensive UI/UX code camp and I am an IBM-certified Enterprise Design Thinking Practitioner. I lean on that framing constantly: understand the problem before drawing the screen.',
        ar: 'اتدرّبت في معهد تكنولوجيا المعلومات (ITI) في معسكر مكثّف لتصميم الواجهات وتجربة المستخدم، ومعتمدة من IBM كممارِسة للتفكير التصميمي المؤسسي. وبستند على الإطار ده باستمرار: افهم المشكلة الأول، وبعدين ارسم الشاشة.',
      },
    ],
  },
  capabilities: [
    { en: 'UI Design', ar: 'تصميم واجهات' },
    { en: 'UX Research', ar: 'بحث المستخدم' },
    { en: 'Design Systems', ar: 'أنظمة تصميم' },
    { en: 'Wireframing', ar: 'مخططات أولية' },
    { en: 'Prototyping', ar: 'نماذج تفاعلية' },
    { en: 'Usability Testing', ar: 'اختبار قابلية الاستخدام' },
    { en: 'UX Writing', ar: 'كتابة تجربة المستخدم' },
    { en: 'Arabic & RTL Design', ar: 'تصميم عربي و RTL' },
    { en: 'Responsive Design', ar: 'تصميم متجاوب' },
    { en: 'Design Thinking', ar: 'التفكير التصميمي' },
  ],
  tools: ['Figma', 'Photoshop', 'HTML', 'CSS'],
  skillGroups: [
    {
      title: { en: 'UX Design', ar: 'تجربة المستخدم' },
      items: [
        { en: 'Wireframing', ar: 'المخططات الأولية' },
        { en: 'Sketching', ar: 'الرسم التخطيطي' },
        { en: 'Prototyping', ar: 'النماذج التفاعلية' },
        { en: 'Usability testing', ar: 'اختبار قابلية الاستخدام' },
        { en: 'UX writing', ar: 'كتابة تجربة المستخدم' },
        { en: 'Research methods', ar: 'مناهج البحث' },
        { en: 'Design thinking', ar: 'التفكير التصميمي' },
        { en: 'Design principles', ar: 'مبادئ التصميم' },
      ],
    },
    {
      title: { en: 'UI Design', ar: 'تصميم الواجهات' },
      items: [
        { en: 'Visual design', ar: 'التصميم البصري' },
        { en: 'Mockups', ar: 'التصاميم النهائية' },
        { en: 'Responsive design', ar: 'التصميم المتجاوب' },
        { en: 'Design systems', ar: 'أنظمة التصميم' },
      ],
    },
    {
      title: { en: 'Tools & Software', ar: 'الأدوات والبرامج' },
      items: [
        { en: 'Figma', ar: 'Figma' },
        { en: 'Photoshop', ar: 'Photoshop' },
        { en: 'HTML', ar: 'HTML' },
        { en: 'CSS', ar: 'CSS' },
      ],
    },
  ],
  experience: [
    {
      id: 'bilqalam',
      role: { en: 'UI Designer', ar: 'مصمّمة واجهات' },
      organisation: { en: 'Bilqalam Institute', ar: 'معهد بالقلم' },
      period: { en: 'Jul 2026 – Present', ar: 'يوليو ٢٠٢٦ – حتى الآن' },
      location: { en: 'Remote', ar: 'عن بُعد' },
      points: [
        {
          en: "Redesigned the institute's website in Figma with responsive layouts for desktop, tablet and mobile.",
          ar: 'أعدت تصميم موقع المعهد في Figma بتخطيطات متجاوبة للديسكتوب والتابلت والموبايل.',
        },
      ],
    },
    {
      id: 'indstrz',
      role: {
        en: 'UI/UX Designer',
        ar: 'مصمّمة واجهات وتجربة مستخدم',
      },
      organisation: { en: 'Indstrz', ar: 'Indstrz' },
      period: { en: '2024 – May 2026', ar: '٢٠٢٤ – مايو ٢٠٢٦' },
      location: { en: 'Remote', ar: 'عن بُعد' },
      points: [
        {
          en: 'Designed the UI for the web platform and the mobile application, maintaining one consistent experience across both.',
          ar: 'صمّمت واجهة منصّة الويب وتطبيق الموبايل، مع الحفاظ على تجربة واحدة متّسقة في الاتنين.',
        },
      ],
    },
    {
      id: 'freelance',
      role: {
        en: 'Freelance UI/UX Designer',
        ar: 'مصمّمة واجهات وتجربة مستخدم — عمل حر',
      },
      organisation: { en: 'Independent', ar: 'عمل مستقل' },
      period: { en: '2024 – Present', ar: '٢٠٢٤ – حتى الآن' },
      location: { en: 'Remote', ar: 'عن بُعد' },
      points: [
        {
          en: 'Designed web and mobile interfaces for a range of freelance clients in Figma.',
          ar: 'صمّمت واجهات ويب وموبايل لعملاء مختلفين في العمل الحر باستخدام Figma.',
        },
        {
          en: 'Worked remotely with clients to deliver modern, responsive and consistent UI.',
          ar: 'اشتغلت عن بُعد مع العملاء لتسليم واجهات حديثة ومتجاوبة ومتّسقة.',
        },
      ],
    },
  ],
  education: [
    {
      degree: {
        en: 'B.Sc. Business Administration — Management Information Systems (English Section)',
        ar: 'بكالوريوس إدارة أعمال — نظم المعلومات الإدارية (القسم الإنجليزي)',
      },
      institution: { en: 'Alexandria University', ar: 'جامعة الإسكندرية' },
      period: { en: '2019 – 2023', ar: '٢٠١٩ – ٢٠٢٣' },
      detail: { en: 'GPA 3.5 / 4.0', ar: 'المعدّل التراكمي ٣٫٥ من ٤' },
    },
  ],
  languages: [
    {
      name: { en: 'Arabic', ar: 'العربية' },
      level: { en: 'Native', ar: 'اللغة الأم' },
    },
    {
      name: { en: 'English', ar: 'الإنجليزية' },
      level: { en: 'Fluent', ar: 'بطلاقة' },
    },
  ],
  certifications: [
    {
      id: 'iti-uiux',
      title: {
        en: 'UI/UX Design — Intensive Code Camp',
        ar: 'تصميم واجهات وتجربة المستخدم — معسكر مكثّف',
      },
      issuer: {
        en: 'ITI · Information Technology Institute',
        ar: 'معهد تكنولوجيا المعلومات (ITI)',
      },
      issuedOn: { en: 'March – July 2025', ar: 'مارس – يوليو ٢٠٢٥' },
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
    {
      id: 'udemy-figma',
      title: { en: 'Learn Figma like a Pro', ar: 'إتقان Figma باحتراف' },
      issuer: { en: 'Udemy', ar: 'Udemy' },
      issuedOn: { en: 'April 2025', ar: 'أبريل ٢٠٢٥' },
      verifyUrl: null,
      asset: null,
    },
    {
      id: 'mahara-ux',
      title: { en: 'UX Design Fundamentals', ar: 'أساسيات تصميم تجربة المستخدم' },
      issuer: { en: 'Mahara-Tech', ar: 'مهارة تك' },
      issuedOn: { en: 'October 2024', ar: 'أكتوبر ٢٠٢٤' },
      verifyUrl: null,
      asset: null,
    },
    {
      id: 'route-uiux',
      title: {
        en: 'UI/UX Design',
        ar: 'تصميم واجهات وتجربة المستخدم',
      },
      issuer: { en: 'Route Academy', ar: 'Route Academy' },
      issuedOn: { en: 'Nov 2023 – Jan 2024', ar: 'نوفمبر ٢٠٢٣ – يناير ٢٠٢٤' },
      verifyUrl: null,
      asset: null,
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

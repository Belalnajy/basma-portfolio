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
      ar: 'مصمّمة واجهات وتجربة مستخدم، بخلفية أكاديمية في نظم المعلومات الإدارية. أصمّم واجهات واضحة وجذّابة بصريًا لمنتجات الويب والهواتف؛ معظمها ثنائي اللغة، ومبنيّ ليُقرأ بالعربية بالسلاسة نفسها التي يُقرأ بها بالإنجليزية.',
    },
    long: [
      {
        en: 'I am a UI/UX designer based in Alexandria, working remotely on web and mobile products across Egypt and the Gulf. My work covers the full interface: research and user flows, information architecture, design systems, and the high-fidelity screens teams build from.',
        ar: 'مصمّمة واجهات وتجربة مستخدم، مقيمة في الإسكندرية وأعمل عن بُعد على منتجات الويب والهواتف في مصر ودول الخليج. يشمل عملي الواجهة بالكامل: البحث ومسارات المستخدم، وهيكلة المعلومات، وأنظمة التصميم، والشاشات النهائية التي تنفّذ منها فرق التطوير.',
      },
      {
        en: 'My degree is in Management Information Systems, which is where the habit comes from: look at the business process before the screen. Most of what I design is data-heavy — marketplaces, booking flows, dashboards, academic submission systems — where the hard part is structure, not decoration.',
        ar: 'تخصّصي الجامعي نظم المعلومات الإدارية، ومنه اكتسبت عادة أساسية: فهم العملية قبل رسم الشاشة. ومعظم ما أصمّمه غنيّ بالبيانات — منصّات تجارية، ومسارات حجز، ولوحات تحكّم، وأنظمة نشر أكاديمي — والتحدّي فيه هو الهيكل لا الزخرفة.',
      },
      {
        en: 'Most of the products I design ship in Arabic, and several ship in Arabic and English at once. That means treating right-to-left as a first-class layout — not a mirrored afterthought — and choosing type, spacing, and rhythm that hold up in both scripts.',
        ar: 'تعمل معظم المنتجات التي أصمّمها بالعربية، ويعمل عدد منها بالعربية والإنجليزية معًا. وهذا يعني التعامل مع الاتجاه من اليمين إلى اليسار بوصفه تخطيطًا أصيلًا لا نسخة معكوسة تُضاف في النهاية، واختيار خطوط ومسافات وإيقاع بصري يصمد في الكتابتين.',
      },
      {
        en: 'I trained at ITI (Information Technology Institute) on their intensive UI/UX code camp and I am an IBM-certified Enterprise Design Thinking Practitioner. I lean on that framing constantly: understand the problem before drawing the screen.',
        ar: 'تدرّبت في معهد تكنولوجيا المعلومات (ITI) ضمن معسكر مكثّف لتصميم الواجهات وتجربة المستخدم، وأحمل اعتماد IBM كممارِسة للتفكير التصميمي المؤسسي. وأستند إلى هذا الإطار باستمرار: فهم المشكلة أولًا، ثم رسم الشاشة.',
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
    { en: 'Arabic & RTL Design', ar: 'التصميم العربي واتجاه RTL' },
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
          ar: 'أعدتُ تصميم موقع المعهد في Figma بتخطيطات متجاوبة لشاشات سطح المكتب واللوحي والهاتف.',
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
          ar: 'صمّمتُ واجهة منصّة الويب وتطبيق الهاتف، مع الحفاظ على تجربة واحدة متّسقة بينهما.',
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
          ar: 'صمّمتُ واجهات للويب والهواتف لعملاء متعدّدين في العمل الحر باستخدام Figma.',
        },
        {
          en: 'Worked remotely with clients to deliver modern, responsive and consistent UI.',
          ar: 'عملتُ عن بُعد مع العملاء لتسليم واجهات حديثة ومتجاوبة ومتّسقة.',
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
      title: {
        en: 'Learn Figma Like a Pro, Mixed with UI/UX',
        ar: 'إتقان Figma باحتراف مع تصميم الواجهات وتجربة المستخدم',
      },
      issuer: { en: 'Udemy', ar: 'Udemy' },
      // The certificate itself is dated 26 March 2025; the CV rounds it to
      // April. The certificate is the primary source.
      issuedOn: { en: 'March 2025 · 10 hours', ar: 'مارس ٢٠٢٥ · ١٠ ساعات' },
      verifyUrl: 'https://ude.my/UC-4d61aed8-f555-4bc0-b2ff-46eb62a118c6',
      asset: '/docs/udemy-figma-certificate.jpg',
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
        ar: 'أبدأ من طبيعة النشاط ومن المستخدمين أنفسهم: مَن على كل طرف من هذا المنتج، وما الذي يسعون إلى إنجازه فعلًا، وأين يتعثّر بهم المسار الحالي؟',
      },
    },
    {
      title: { en: 'Define', ar: 'أحدّد' },
      body: {
        en: 'Turn that into structure: the flows, the screen inventory, the hierarchy of every decision on a page. Most interface problems are structure problems wearing a visual costume.',
        ar: 'أُحوّل ذلك إلى هيكل: المسارات، وقائمة الشاشات، وترتيب أولوية كل قرار داخل الصفحة. فمعظم مشكلات الواجهات هي في جوهرها مشكلات بنية تتّخذ مظهرًا بصريًا.',
      },
    },
    {
      title: { en: 'Design', ar: 'أصمّم' },
      body: {
        en: 'Build the system before the pages — type scale, spacing, colour roles, components — then compose screens from it so the product stays consistent as it grows.',
        ar: 'أبني النظام قبل الصفحات — مقياس الخطوط، والمسافات، وأدوار الألوان، والمكوّنات — ثم أُركّب الشاشات منه، ليبقى المنتج متّسقًا مع اتّساعه.',
      },
    },
    {
      title: { en: 'Validate', ar: 'أتحقّق' },
      body: {
        en: 'Prototype the risky parts and put them in front of people. Check the flow in both languages, on real screen sizes, before it reaches development.',
        ar: 'أُعِدّ نموذجًا تفاعليًا للأجزاء الحسّاسة وأعرضه على مستخدمين حقيقيين، وأراجع المسار باللغتين وعلى مقاسات شاشات فعلية قبل انتقاله إلى التطوير.',
      },
    },
  ],
})

export default site

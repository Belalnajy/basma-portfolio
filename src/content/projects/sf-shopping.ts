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
    ar: 'موقع مؤسسي عربي عليه أن يقنع ثلاث فئات مختلفة — متسوّقين وتجّارًا ومستثمرين — دون أن ينقسم إلى ثلاثة مواقع.',
  },
  client: { en: 'Smart & Fast Shopping', ar: 'Smart & Fast Shopping' },
  industry: { en: 'Retail Technology', ar: 'تقنية التجزئة' },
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
        ar: 'الصفحة الرئيسية لـ S&F: الواجهة الرئيسية، ونبذة عن الشركة، وبطاقات المميّزات، وخطوات الرحلة، والأسئلة الشائعة، والشركاء.',
      },
      caption: {
        en: 'The home page runs right to left throughout: the app mockup sits on the reading-exit side, and the primary action lands where the eye finishes each line.',
        ar: 'تعمل الصفحة الرئيسية من اليمين إلى اليسار بالكامل: صورة التطبيق في جهة نهاية القراءة، والإجراء الأساسي حيث تنتهي العين من كل سطر.',
      },
      feature: true,
    },
    {
      image: 'sf-shopping/store',
      alt: {
        en: 'Merchants page: hero, benefit cards, a growth statistics row, supported store types and a full feature list.',
        ar: 'صفحة التجّار: الواجهة الرئيسية، وبطاقات الفوائد، وصفّ إحصاءات النمو، وأنواع المتاجر المدعومة، وقائمة المميّزات كاملة.',
      },
      caption: {
        en: 'The merchant page is the sales pitch. Benefits come first as scannable cards, numbers second as proof, and the exhaustive feature list last — for the merchant who is already convinced and now comparing.',
        ar: 'صفحة التجّار هي عرض البيع. تأتي الفوائد أولًا في بطاقات سريعة القراءة، ثم الأرقام دليلًا، ثم قائمة المميّزات الكاملة في الختام — للتاجر الذي اقتنع وصار يقارن.',
      },
      feature: true,
    },
    {
      image: 'sf-shopping/about',
      alt: {
        en: 'About page with a portrait-framed photo, company vision statement, and a mission panel with bullet commitments.',
        ar: 'صفحة «من نحن» بصورة داخل إطار عضوي، وبيان الرؤية، ولوحة الرسالة مع التزامات موجزة.',
      },
      caption: {
        en: 'Vision and mission are the two blocks investors actually read, so they get real typographic weight instead of being buried in body copy.',
        ar: 'الرؤية والرسالة هما الكتلتان اللتان يقرؤهما المستثمر فعلًا، لذا نالتا وزنًا طباعيًّا حقيقيًّا بدل أن تُدفنا وسط النص.',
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
        ar: 'يطلب نموذج المستثمر حجم الاستثمار في نطاقات جاهزة بدل رقم مفتوح — أسرع في الإجابة وأسهل في التوجيه.',
      },
    },
  ],
  overview: {
    en: 'Smart & Fast Shopping is a Makkah-based retail-tech company helping traditional stores move to digital operations. The Arabic-first corporate site introduces the company, pitches merchants on joining, and gives investors somewhere credible to land.',
    ar: 'Smart & Fast Shopping شركة تقنية تجزئة مقرّها مكة المكرّمة، تساعد المتاجر التقليدية على التحوّل الرقمي. ويُعرّف الموقع المؤسسي العربي بالشركة، ويقنع التجّار بالانضمام، ويمنح المستثمرين وجهة موثوقة يصلون إليها.',
  },
  challenge: {
    en: 'Three audiences with different questions share one site. A shopper wants the app, a merchant wants to know what the platform does for their store, an investor wants the vision and the numbers. Give each of them a page and the site fragments; force them onto one page and nobody is served properly.',
    ar: 'ثلاث فئات بأسئلة مختلفة تتشارك موقعًا واحدًا. فالمتسوّق يريد التطبيق، والتاجر يريد أن يعرف ما ستقدّمه المنصّة لمتجره، والمستثمر يريد الرؤية والأرقام. ومنح كلٍّ منهم صفحة يفتّت الموقع، وحشرهم في صفحة واحدة يضيّع حقّ الجميع.',
  },
  process: [
    {
      title: {
        en: 'Gave each audience a lane, not a website',
        ar: 'منح كل فئة مسارًا لا موقعًا',
      },
      body: {
        en: 'The home page speaks to shoppers and holds both conversion actions in the header — download the app, become a partner. Merchants get a dedicated page with the full argument; investors are served by the about page plus the partner action that follows them everywhere.',
        ar: 'تخاطب الصفحة الرئيسية المتسوّقين وتحمل إجراءَي التحويل في الترويسة: تحميل التطبيق، والاستثمار مع الشركة. وللتجّار صفحة مخصّصة تعرض الحجّة كاملة، ويخدم المستثمرين صفحة «من نحن» مع زر الشراكة المرافق لهم في كل مكان.',
      },
    },
    {
      title: {
        en: 'Designed the RTL grid from the start',
        ar: 'تصميم شبكة عربية من البداية',
      },
      body: {
        en: 'Navigation, cards, statistics and the footer columns all read right to left. Because the grid was built that way rather than flipped afterwards, image and text pairings sit on the correct sides and nothing needed a directional exception.',
        ar: 'يُقرأ التنقّل والبطاقات والإحصاءات وأعمدة التذييل جميعها من اليمين إلى اليسار. ولأن الشبكة بُنيت هكذا ولم تُقلَب لاحقًا، وقعت أزواج الصورة والنص في جهاتها الصحيحة دون حاجة إلى أي استثناء اتجاهي.',
      },
    },
    {
      title: {
        en: 'Kept green for action and slate for authority',
        ar: 'الأخضر للإجراء والرمادي المزرقّ للثقة',
      },
      body: {
        en: 'Green appears only on things you can click. Long-form sections sit on a dark slate panel that signals substance rather than sales. A visitor can therefore find the next step on any page without reading it.',
        ar: 'لا يظهر الأخضر إلا على ما يمكن الضغط عليه. وتستقرّ الأقسام الطويلة على لوحة رمادية مزرقّة داكنة توحي بالمضمون لا بالبيع، فيستطيع الزائر أن يجد خطوته التالية في أي صفحة دون أن يقرأ.',
      },
    },
    {
      title: {
        en: 'Ordered the merchant page by decision stage',
        ar: 'ترتيب صفحة التاجر وفق مرحلة القرار',
      },
      body: {
        en: 'Benefits, then evidence, then the exhaustive feature list. A merchant scanning for thirty seconds gets the argument; one comparing platforms line by line gets the detail — from the same page, in the order those two behaviours actually occur.',
        ar: 'الفوائد، ثم الأدلة، ثم قائمة المميّزات الكاملة. فالتاجر الذي يتصفّح ثلاثين ثانية يحصل على الحجّة، والذي يقارن سطرًا بسطر يحصل على التفاصيل — من الصفحة نفسها، وبالترتيب الذي يحدث به السلوكان فعلًا.',
      },
    },
  ],
  solution: {
    en: 'A single Arabic site with three clear lanes. Shoppers land on the app, merchants get a page that argues its case in decision order, and investors find vision, mission and numbers without hunting — with one green accent marking every action across all of it.',
    ar: 'موقع عربي واحد بثلاثة مسارات واضحة. يصل المتسوّق إلى التطبيق، وينال التاجر صفحة تعرض الحجّة بترتيب القرار، ويجد المستثمر الرؤية والرسالة والأرقام دون عناء — بلون أخضر واحد يعلّم كل إجراء في الموقع كلّه.',
  },
  highlights: [
    {
      en: 'Three audiences served from one site without fragmenting the navigation',
      ar: 'ثلاث فئات مخدومة من موقع واحد دون تفتيت بنية التنقّل',
    },
    {
      en: 'RTL grid designed natively, not mirrored from an English layout',
      ar: 'شبكة عربية مصمَّمة أصالةً لا معكوسة عن تخطيط إنجليزي',
    },
    {
      en: 'Merchant page sequenced by decision stage: benefits, proof, then full detail',
      ar: 'صفحة التاجر مرتّبة وفق مرحلة القرار: فوائد، ثم أدلة، ثم تفاصيل كاملة',
    },
    {
      en: 'A single accent colour reserved exclusively for actions',
      ar: 'لون تمييز واحد محجوز للإجراءات وحدها',
    },
  ],
  outcome: null,
})

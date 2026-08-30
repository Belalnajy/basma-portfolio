import { defineProject } from '../schema'

export default defineProject({
  slug: 'uduipa',
  title: {
    en: 'UDUIPA — African Private Universities Union',
    ar: 'اتحاد الجامعات والمعاهد الخاصة والأهلية بأفريقيا',
  },
  shortTitle: { en: 'UDUIPA', ar: 'اتحاد الجامعات' },
  tagline: {
    en: 'A membership portal for an academic union spanning twenty countries, where the main job is proving a membership is real.',
    ar: 'بوّابة عضوية لاتحاد أكاديمي في عشرين دولة، ومهمّتها الأساسية إثبات إن العضوية حقيقية.',
  },
  client: {
    en: 'Union of Private Universities and Institutes in Africa',
    ar: 'اتحاد الجامعات والمعاهد الخاصة والأهلية بأفريقيا',
  },
  industry: { en: 'Education · Membership Body', ar: 'تعليم · جهة عضوية' },
  platform: 'web',
  market: { en: 'Africa · Arab world', ar: 'أفريقيا · العالم العربي' },
  productLanguages: ['ar'],
  year: 2025,
  role: {
    en: 'UI/UX Designer — web portal',
    ar: 'تصميم واجهات وتجربة مستخدم — بوّابة إلكترونية',
  },
  tools: ['Figma'],
  liveUrl: 'https://uduipa.com/',
  tier: 2,
  featured: false,
  order: 8,
  palette: { bg: '#111111', accent: '#D4AF37', fg: '#FFFFFF' },
  cover: 'uduipa/home',
  hero: 'uduipa/home',
  screens: [
    {
      image: 'uduipa/home-full',
      alt: {
        en: 'UDUIPA home page: hero, vision and mission blocks, membership statistics, member university carousel, individual members and news.',
        ar: 'الصفحة الرئيسية: الواجهة، والرؤية والرسالة، وإحصاءات العضوية، وشريط الجامعات الأعضاء، والأعضاء الأفراد، والأخبار.',
      },
      caption: {
        en: 'Member logos and counts appear before any descriptive text. For a union, the roster is the argument.',
        ar: 'شعارات الأعضاء وأعدادهم بتظهر قبل أي نص وصفي. بالنسبة لاتحاد، القائمة نفسها هي الحجّة.',
      },
      feature: true,
    },
    {
      image: 'uduipa/universities',
      alt: {
        en: 'Member universities directory over a lit map of Africa, with filters by country and university type.',
        ar: 'دليل الجامعات الأعضاء فوق خريطة مضيئة لأفريقيا، مع فلاتر حسب الدولة ونوع الجامعة.',
      },
      caption: {
        en: 'The map is doing real work here: a union that spans a continent has to look like it does before anyone reads a number.',
        ar: 'الخريطة بتشتغل هنا فعلًا: اتحاد ممتد على قارة كاملة لازم يبان كده قبل ما حد يقرا رقم.',
      },
      feature: true,
    },
    {
      image: 'uduipa/about',
      alt: {
        en: 'About page: identity statement, vision and mission with photographs, membership statistics and union objectives.',
        ar: 'صفحة عن الاتحاد: التعريف، والرؤية والرسالة بصور، وإحصاءات العضوية، وأهداف الاتحاد.',
      },
      caption: {
        en: 'The objectives are linked along a path so they read as one programme rather than separate claims.',
        ar: 'الأهداف موصولة على مسار واحد عشان تتقري كبرنامج مش دعاوى منفصلة.',
      },
    },
    {
      image: 'uduipa/verify',
      alt: {
        en: 'Membership verification screen: enter a membership number or scan a QR code to confirm a certificate.',
        ar: 'شاشة التحقّق من العضوية: إدخال رقم العضوية أو مسح رمز QR لتأكيد الشهادة.',
      },
      caption: {
        en: 'Verification is the most frequent reason to visit, so it sits in the primary navigation and needs exactly one field.',
        ar: 'التحقّق هو أكتر سبب متكرّر للزيارة، فمكانه في التنقّل الأساسي ومحتاج حقل واحد بالظبط.',
      },
    },
    {
      image: 'uduipa/contact',
      alt: {
        en: 'Contact page with four channel cards, a message form, working hours and a membership call to action.',
        ar: 'صفحة التواصل بأربع كروت قنوات، ونموذج رسالة، وساعات العمل، ودعوة للانضمام.',
      },
      caption: {
        en: 'Four channel cards come first because institutional enquiries usually arrive by phone or official email, not a web form.',
        ar: 'أربع كروت قنوات في الأول لأن الاستفسارات المؤسسية بتيجي غالبًا بالتليفون أو البريد الرسمي، مش من نموذج ويب.',
      },
    },
  ],
  overview: {
    en: 'UDUIPA is a union of private universities and institutes across Africa, operating under the Université Africaine Franco-Arabe. I designed the Arabic portal: the union profile, member directories, news, membership verification and contact.',
    ar: 'اتحاد الجامعات والمعاهد الخاصة والأهلية بأفريقيا بيشتغل تحت إشراف الجامعة الأفريقية الفرنسية العربية. صمّمت البوّابة العربية: تعريف الاتحاد، وأدلة الأعضاء، والأخبار، والتحقّق من العضوية، والتواصل.',
  },
  challenge: {
    en: 'A membership body earns trust through evidence, not description. The portal had to make counts, member institutions and certificate verification visible immediately, in a dark Arabic layout that still reads comfortably over long passages.',
    ar: 'جهة العضوية بتكسب الثقة بالدليل مش بالوصف. البوّابة كان لازم تخلّي الأعداد والجامعات الأعضاء والتحقّق من الشهادة ظاهرين فورًا، في تخطيط عربي داكن يفضل مريح في القراءة الطويلة.',
  },
  process: [],
  solution: {
    en: 'A black and gold portal that leads with evidence: statistics, member logos and individual member cards ahead of the prose. Certificate verification sits in the primary navigation rather than a sub-page, because it is the most frequent reason to visit.',
    ar: 'بوّابة سوداء وذهبية بتبدأ بالدليل: الإحصاءات وشعارات الأعضاء وكروت الأفراد قبل النص. والتحقّق من الشهادة موجود في التنقّل الأساسي مش في صفحة فرعية، لأنه أكتر سبب متكرّر للزيارة.',
  },
  highlights: [
    {
      en: 'Evidence-first home page: counts and member logos before descriptive text',
      ar: 'رئيسية تبدأ بالدليل: الأعداد وشعارات الأعضاء قبل النص الوصفي',
    },
    {
      en: 'Certificate verification promoted into primary navigation',
      ar: 'التحقّق من الشهادة مرفوع للتنقّل الأساسي',
    },
    {
      en: 'Union objectives connected along a path so they read as one programme',
      ar: 'أهداف الاتحاد موصولة على مسار واحد عشان تتقري كبرنامج',
    },
    {
      en: 'Dark Arabic layout tuned for comfortable long-form reading',
      ar: 'تخطيط عربي داكن مضبوط لقراءة طويلة مريحة',
    },
  ],
  outcome: null,
})

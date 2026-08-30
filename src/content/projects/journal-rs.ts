import { defineProject } from '../schema'

export default defineProject({
  slug: 'journal-rs',
  title: {
    en: 'Journal of Research and Studies',
    ar: 'مجلة البحوث والدراسات',
  },
  shortTitle: { en: 'Journal of Research', ar: 'مجلة البحوث' },
  tagline: {
    en: 'A peer-reviewed academic journal platform where a fourteen-field researcher signup had to stop feeling like paperwork.',
    ar: 'منصّة مجلة علمية محكّمة، تسجيل الباحث فيها من أربعتاشر حقل وكان لازم يبطّل يبان كأنه أوراق رسمية.',
  },
  client: {
    en: 'Journal of Research and Studies · Université Africaine Franco-Arabe',
    ar: 'مجلة البحوث والدراسات · الجامعة الأفريقية الفرنسية العربية',
  },
  industry: { en: 'Academic Publishing', ar: 'نشر أكاديمي' },
  platform: 'web',
  market: { en: 'Arab & African academia', ar: 'الأوساط الأكاديمية العربية والأفريقية' },
  productLanguages: ['ar'],
  year: 2025,
  role: {
    en: 'UI/UX Designer — academic publishing system',
    ar: 'تصميم واجهات وتجربة مستخدم — نظام نشر أكاديمي',
  },
  tools: ['Figma'],
  liveUrl: null,
  tier: 2,
  featured: false,
  order: 7,
  palette: { bg: '#1E3A8A', accent: '#C9A24D', fg: '#FFFFFF' },
  cover: 'journal-rs/register',
  screens: [
    {
      image: 'journal-rs/home',
      alt: {
        en: 'Journal home: hero with publication counters, latest research section, four navigation cards and an archive search band.',
        ar: 'الصفحة الرئيسية: واجهة بعدّادات النشر، وقسم أحدث الأبحاث، وأربع كروت تنقّل، وشريط البحث في الأرشيف.',
      },
      caption: {
        en: 'Four cards cover the only four things anyone comes here to do: submit, browse issues, check the board, read the rules.',
        ar: 'أربع كروت بتغطّي الأربع حاجات الوحيدة اللي حد بيدخل عشانها: يقدّم بحث، يتصفّح الأعداد، يشوف الهيئة، يقرا الشروط.',
      },
      feature: true,
    },
    {
      image: 'journal-rs/register',
      alt: {
        en: 'Researcher registration form with paired fields for name, email, ORCID, institution, country, city, specialty and password.',
        ar: 'نموذج تسجيل الباحث بحقول متجاورة للاسم والبريد وORCID والجهة العلمية والدولة والمدينة والتخصّص وكلمة المرور.',
      },
      caption: {
        en: 'Fourteen fields, paired by relationship and each carrying its own hint. ORCID gets an explanation because half of applicants will not know whether they have one.',
        ar: 'أربعتاشر حقل، متجوّزين حسب العلاقة وكل واحد معاه تلميحه. وORCID أخد شرح لأن نص المتقدّمين مش هيعرفوا هما عندهم واحد ولا لأ.',
      },
      feature: true,
    },
    {
      image: 'journal-rs/about',
      alt: {
        en: 'About page with mission and vision panels, journal objectives, and the full list of publishing fields.',
        ar: 'صفحة عن المجلة بلوحات الرسالة والرؤية، وأهداف المجلة، وقائمة مجالات النشر كاملة.',
      },
      caption: {
        en: 'Academic credibility is made of long text. Panels, icons and two-column lists break it into passages a researcher can actually check against their own field.',
        ar: 'المصداقية الأكاديمية مبنية على نص طويل. اللوحات والأيقونات والقوايم على عمودين بتكسّره لفقرات الباحث يقدر يقارنها بتخصّصه فعلًا.',
      },
    },
  ],
  overview: {
    en: 'The Journal of Research and Studies publishes peer-reviewed research across the humanities, sciences and applied fields. I designed the public platform and the researcher account flow — home, about, publishing rules, archive search and registration.',
    ar: 'مجلة البحوث والدراسات بتنشر أبحاثًا محكّمة في العلوم الإنسانية والتطبيقية. صمّمت المنصّة العامة ومسار حساب الباحث — الرئيسية، وعن المجلة، وشروط النشر، والبحث في الأرشيف، والتسجيل.',
  },
  challenge: {
    en: 'Academic platforms carry two heavy loads at once: very long institutional text, and a registration form with fourteen fields nobody wants to fill in. Both had to feel credible rather than bureaucratic.',
    ar: 'المنصّات الأكاديمية بتشيل حِملين تقال في نفس الوقت: نصوص مؤسسية طويلة جدًا، ونموذج تسجيل من أربعتاشر حقل محدش عايز يملاه. والاتنين كان لازم يبانوا موثوقين مش بيروقراطيين.',
  },
  process: [],
  solution: {
    en: 'Navy and gold for institutional weight, with long text broken into titled panels and objective cards. The registration form pairs related fields side by side and explains the unfamiliar ones inline, so the length reads as thoroughness rather than obstruction.',
    ar: 'كحلي وذهبي للوزن المؤسسي، والنصوص الطويلة متقسّمة للوحات معنونة وكروت أهداف. ونموذج التسجيل بيحطّ الحقول المترابطة جنب بعض ويشرح غير المألوف منها في مكانه، فالطول بيبان دقّة مش عرقلة.',
  },
  highlights: [
    {
      en: 'Fourteen-field registration paired by relationship with inline explanations',
      ar: 'تسجيل من أربعتاشر حقل متجوّزين حسب العلاقة مع شرح داخل النموذج',
    },
    {
      en: 'Long institutional text broken into scannable titled panels',
      ar: 'نصوص مؤسسية طويلة متقسّمة للوحات معنونة سهلة المسح',
    },
    {
      en: 'Four-card home routing covering every real visitor intent',
      ar: 'أربع كروت في الرئيسية بتغطّي كل نيّة زيارة حقيقية',
    },
    {
      en: 'Navy and gold system signalling institutional credibility',
      ar: 'نظام كحلي وذهبي بيوصّل المصداقية المؤسسية',
    },
  ],
  outcome: null,
})

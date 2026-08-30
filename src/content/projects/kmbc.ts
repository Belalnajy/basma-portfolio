import { defineProject } from '../schema'

export default defineProject({
  slug: 'kmbc',
  title: {
    en: 'KMBC — Kuwait Modern Buildings Construction',
    ar: 'KMBC — الكويت الحديثة لمقاولات المباني',
  },
  shortTitle: { en: 'KMBC', ar: 'KMBC' },
  tagline: {
    en: 'A construction company site built for one visitor: the person deciding who to award a contract to.',
    ar: 'موقع شركة مقاولات مبنيّ لزائر واحد: صاحب القرار الذي يرسي المشروع.',
  },
  client: {
    en: 'Kuwait Modern Buildings Construction Co.',
    ar: 'شركة الكويت الحديثة لمقاولات المباني',
  },
  industry: { en: 'Construction · Engineering', ar: 'مقاولات · هندسة' },
  platform: 'web',
  market: { en: 'Kuwait', ar: 'الكويت' },
  productLanguages: ['en'],
  year: null,
  role: {
    en: 'UI/UX Designer — corporate website',
    ar: 'تصميم واجهات وتجربة مستخدم — الموقع المؤسسي',
  },
  tools: ['Figma'],
  liveUrl: 'https://www.kmbc-kw.com/',
  tier: 2,
  featured: false,
  order: 9,
  palette: { bg: '#0B1A2E', accent: '#FF8A65', fg: '#FFFFFF' },
  cover: 'kmbc/home',
  hero: 'kmbc/home',
  screens: [
    {
      image: 'kmbc/home-full',
      alt: {
        en: 'KMBC home page: construction-site hero, four pillars, a vertical tabbed core-services section, portfolio mosaic and contact band.',
        ar: 'الصفحة الرئيسية: واجهة بصورة موقع إنشاءات، وأربع ركائز، وقسم خدمات بتبويبات رأسية، وشبكة أعمال، وشريط تواصل.',
      },
      caption: {
        en: 'Five service lines sit in a vertical tab list, so a visitor reads only the one that matches their project instead of scrolling past four they do not need.',
        ar: 'خمسة خطوط خدمة في قائمة تبويبات رأسية، فيقرأ الزائر ما يخصّ مشروعه وحده بدل أن يمرّ على أربعة لا يحتاجها.',
      },
      feature: true,
    },
    {
      image: 'kmbc/phone-home',
      alt: {
        en: 'The KMBC home page on a phone, with the service tabs stacked and the call action docked.',
        ar: 'الصفحة الرئيسية لـ KMBC على الهاتف، وقد تراصّت تبويبات الخدمات وثبت زر الاتصال.',
      },
      caption: {
        en: 'On a phone the vertical tabs stack, but the call and WhatsApp actions stay docked — a site visit is still one tap away.',
        ar: 'تتراصّ التبويبات على الهاتف، لكن يبقى زرّا الاتصال وواتساب ثابتين — فزيارة الموقع لا تزال على بُعد ضغطة واحدة.',
      },
    },
  ],
  overview: {
    en: 'KMBC is a Kuwaiti construction company working across industrial, residential and civil infrastructure. I designed the corporate site: capability positioning, service lines, project portfolio and enquiry routes.',
    ar: 'KMBC شركة مقاولات كويتية تعمل في البنية الصناعية والسكنية والمدنية. صمّمتُ الموقع المؤسسي: عرض القدرات، وخطوط الخدمة، ومعرض المشاريع، ومسارات الاستفسار.',
  },
  challenge: {
    en: 'Construction sites all promise the same four things. The design had to separate five distinct service lines and let a decision-maker reach the relevant one, plus a way to call, within a single screen of scrolling.',
    ar: 'تَعِد مواقع المقاولات جميعها بالوعود الأربعة نفسها. وكان على التصميم أن يفصل خمسة خطوط خدمة مختلفة، وأن يوصل صاحب القرار إلى ما يخصّه وإلى وسيلة اتصال، في حدود شاشة تمرير واحدة.',
  },
  process: [],
  solution: {
    en: 'A deep navy site with a coral accent reserved entirely for actions. Four pillars carry the positioning, a vertical tab list separates the service lines, and call and WhatsApp stay docked so an enquiry is never more than one tap away.',
    ar: 'موقع كحلي داكن بلون مرجاني محجوز بالكامل للإجراءات. تحمل أربع ركائز رسالة الشركة، وتفصل قائمة تبويبات رأسية خطوط الخدمة، ويبقى زرّا الاتصال وواتساب ثابتين فلا يبتعد الاستفسار أكثر من ضغطة.',
  },
  highlights: [
    {
      en: 'Five service lines separated by a vertical tab list instead of stacked sections',
      ar: 'خمسة خطوط خدمة مفصولة بقائمة تبويبات رأسية بدل أقسام متراصّة',
    },
    {
      en: 'Four-pillar positioning block placed above the service detail',
      ar: 'كتلة تعريفية من أربع ركائز تسبق تفاصيل الخدمات',
    },
    {
      en: 'Docked call and WhatsApp actions for one-tap enquiries',
      ar: 'زرّا اتصال وواتساب ثابتان لاستفسار بضغطة واحدة',
    },
    {
      en: 'Coral accent reserved exclusively for actions on a deep navy ground',
      ar: 'لون مرجاني محجوز للإجراءات وحدها على أرضية كحلية داكنة',
    },
  ],
  outcome: null,
})

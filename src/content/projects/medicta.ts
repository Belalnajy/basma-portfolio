import { defineProject } from '../schema'

export default defineProject({
  slug: 'medicta',
  title: {
    en: 'Medicta — Medical Offers & Booking',
    ar: 'Medicta — عروض طبية وحجز مواعيد',
  },
  shortTitle: { en: 'Medicta', ar: 'Medicta' },
  tagline: {
    en: 'A booking app where the price you will actually pay — online and at the clinic — is settled before you tap confirm.',
    ar: 'تطبيق حجز يوضّح المبلغ الذي ستدفعه فعلًا — إلكترونيًّا وفي العيادة — قبل الضغط على زر التأكيد.',
  },
  client: { en: 'Medicta', ar: 'Medicta' },
  industry: { en: 'Healthcare · Booking', ar: 'رعاية صحية · حجز مواعيد' },
  platform: 'mobile',
  market: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
  productLanguages: ['en'],
  year: 2026,
  role: {
    en: 'UI/UX Designer — mobile app redesign',
    ar: 'تصميم واجهات وتجربة مستخدم — إعادة تصميم تطبيق الهاتف',
  },
  tools: ['Figma'],
  liveUrl: 'https://play.google.com/store/apps/details?id=com.medicta',
  tier: 1,
  featured: true,
  order: 3,
  palette: { bg: '#F7FAFA', accent: '#0D9488', fg: '#111827' },
  cover: 'medicta/doctor-profile',
  screens: [
    {
      image: 'medicta/home',
      alt: {
        en: 'Medicta home: greeting, search, service categories, limited offer banner, offers by specialty, providers and a statistics block.',
        ar: 'الشاشة الرئيسية: ترحيب وبحث وتصنيفات للخدمات ولافتة عرض محدود وعروض حسب التخصّص ومقدّمو خدمة وإحصاءات.',
      },
      caption: {
        en: 'The home screen is organised by how people arrive: some know the specialty, some are hunting a discount, some want a provider they already trust. Each gets its own entry point above the fold or just below it.',
        ar: 'رُتّبت الشاشة الرئيسية وفق طرق وصول المستخدمين: منهم من يعرف التخصّص، ومنهم من يبحث عن خصم، ومنهم من يريد مقدّم خدمة يثق به. ولكلٍّ منهم مدخله الخاص فوق حدّ الطيّ أو تحته مباشرة.',
      },
      feature: true,
    },
    {
      image: 'medicta/offers-list',
      alt: {
        en: 'Offers list filtered to dentistry, showing 65 offers with discount badges, struck-through prices and validity dates.',
        ar: 'قائمة العروض مصفّاة على طب الأسنان، وتعرض ٦٥ عرضًا بشارات خصم وأسعار مشطوبة وتواريخ صلاحية.',
      },
      caption: {
        en: 'Every offer card answers the same four questions in the same order: what, how much off, what it costs now, and until when. Consistency is what makes 65 results scannable.',
        ar: 'تجيب كل بطاقة عرض عن الأسئلة الأربعة نفسها وبالترتيب ذاته: ما العرض، وكم الخصم، وكم السعر الآن، وحتى متى يسري. والاتّساق هو ما يجعل ٦٥ نتيجة قابلة للمسح السريع.',
      },
    },
    {
      image: 'medicta/offer-detail',
      alt: {
        en: 'Offer detail for a cosmetic dentistry package: banner, price with saving, description, date and time slot picker, payment summary.',
        ar: 'تفاصيل عرض لباقة تجميل أسنان: لافتة، والسعر مع قيمة التوفير، والوصف، ومحدّد اليوم والوقت، وملخّص الدفع.',
      },
      caption: {
        en: 'The saving is stated as a number, not just a percentage, and it sits directly under the price it applies to.',
        ar: 'تُكتب قيمة التوفير رقمًا لا نسبةً فحسب، وتقع تحت السعر الذي تنطبق عليه مباشرة.',
      },
      feature: true,
    },
    {
      image: 'medicta/doctor-profile',
      alt: {
        en: 'Doctor profile with photo, rating, credentials, biography, service chips, slot picker and a payment summary splitting online and clinic payment.',
        ar: 'ملف طبيب بصورة وتقييم ومؤهلات ونبذة وشرائح خدمات ومحدّد مواعيد وملخّص دفع يفصل بين السداد الإلكتروني والسداد في العيادة.',
      },
      caption: {
        en: 'The payment summary is the screen I spent longest on: consultation fee, discount, what is paid online, and what is still owed at the clinic — four lines that prevent the most common booking complaint.',
        ar: 'ملخّص الدفع هو الجزء الذي استغرق مني أطول وقت: سعر الكشف، والخصم، والمبلغ المسدَّد إلكترونيًّا، والمتبقّي في العيادة — أربعة أسطر تمنع أكثر الشكاوى تكرارًا في الحجز.',
      },
      feature: true,
    },
  ],
  overview: {
    en: 'Medicta lets patients in Saudi Arabia browse discounted medical offers by specialty, compare providers, and book a specific slot with a named doctor. I designed the iOS app: discovery, offer detail, provider profiles and the full booking-to-payment flow.',
    ar: 'يتيح Medicta للمرضى في السعودية تصفّح عروض طبية مخفّضة حسب التخصّص، والمقارنة بين مقدّمي الخدمة، وحجز موعد محدّد مع طبيب بعينه. صمّمتُ تطبيق iOS: الاستكشاف، وتفاصيل العرض، وملفات الأطباء، ومسار الحجز والدفع كاملًا.',
  },
  challenge: {
    en: 'Medical booking apps lose people at the price. A discounted package, a consultation fee, a portion paid online and a remainder paid at the clinic — if any of that surfaces late, the booking is abandoned or the patient arrives expecting a different number. The flow had to make the final amounts unambiguous before the confirm button, without turning the screen into an invoice.',
    ar: 'تفقد تطبيقات الحجز الطبي مستخدميها عند السعر. فهناك باقة مخفّضة، وسعر كشف، وجزء يُسدَّد إلكترونيًّا، وباقٍ يُدفع في العيادة — وإن ظهر أيٌّ من ذلك متأخّرًا، أُلغي الحجز أو وصل المريض متوقّعًا رقمًا آخر. كان على المسار أن يوضّح المبالغ النهائية بلا لبس قبل زر التأكيد، دون أن تتحوّل الشاشة إلى فاتورة.',
  },
  process: [
    {
      title: {
        en: 'Traced where bookings get abandoned',
        ar: 'تتبّع المواضع التي يتعثّر عندها الحجز',
      },
      body: {
        en: 'I walked the flow from three starting points — a search, an offer banner, a provider profile — and marked every screen where a new number appears. Each of those was a potential drop-off, and each one needed the total to be visible rather than implied.',
        ar: 'سلكتُ المسار من ثلاث نقاط بداية — بحث، ولافتة عرض، وملف مقدّم خدمة — وعلّمتُ كل شاشة يظهر فيها رقم جديد. كل واحدة منها نقطة تسرّب محتملة، وكل واحدة كانت بحاجة إلى إظهار الإجمالي صراحةً لا إلى تركه ضمنيًّا.',
      },
    },
    {
      title: {
        en: 'Made the slot picker the fastest step',
        ar: 'جعل اختيار الموعد أسرع الخطوات',
      },
      body: {
        en: 'Days sit in a horizontal strip with the selected one clearly held, and times below it as a simple grid. No calendar modal, no scroll wheel — for a booking two weeks out at most, a week strip is faster and shows availability at a glance.',
        ar: 'تُعرض الأيام في شريط أفقي مع تعليم واضح لليوم المختار، وتحته المواعيد في شبكة بسيطة. دون نافذة تقويم ولا عجلة اختيار — فلحجز لا يتجاوز أسبوعين، يكون شريط الأسبوع أسرع ويوضّح المتاح بنظرة واحدة.',
      },
    },
    {
      title: {
        en: 'Split the payment into four honest lines',
        ar: 'تقسيم الدفع إلى أربعة أسطر صريحة',
      },
      body: {
        en: 'Fee, discount, paid online, paid at clinic. The clinic line gets emphasis equal to the online one, because that is the number the patient will be asked for in person — the one an app is most tempted to hide.',
        ar: 'السعر، والخصم، والمبلغ المسدَّد إلكترونيًّا، والمبلغ المستحقّ في العيادة. ويأخذ سطر العيادة التأكيد نفسه الذي يأخذه سطر السداد الإلكتروني، لأنه الرقم الذي سيُطلب من المريض وجهًا لوجه — وهو الرقم الذي تميل التطبيقات إلى إخفائه.',
      },
    },
    {
      title: {
        en: 'Used teal to mean one thing only',
        ar: 'قصر الأخضر المزرقّ على معنى واحد',
      },
      body: {
        en: 'Teal marks progress and confirmation; red is reserved for discounts and limited-time markers. Because the two never trade roles, a patient learns the colour language in one screen and carries it through the rest of the flow.',
        ar: 'يعلّم الأخضر المزرقّ التقدّم والتأكيد، والأحمر محجوز للخصومات والعروض المحدودة. ولأن اللونين لا يتبادلان الأدوار، يتعلّم المريض لغة الألوان من شاشة واحدة ويمضي بها في بقية المسار.',
      },
    },
  ],
  solution: {
    en: 'A light, calm booking app where the money is never a surprise. Discovery is organised around how patients actually arrive, the slot picker takes two taps, and the payment breakdown states both what is charged now and what is owed later — in the same weight.',
    ar: 'تطبيق حجز فاتح وهادئ، لا تكون فيه المبالغ مفاجأة أبدًا. رُتّب الاستكشاف وفق طرق وصول المرضى فعلًا، ويتمّ اختيار الموعد بضغطتين، ويوضّح تفصيل الدفع المستحقّ الآن والمستحقّ لاحقًا بدرجة الوضوح نفسها.',
  },
  highlights: [
    {
      en: 'Booking flow from three entry points: search, offer, and provider profile',
      ar: 'مسار حجز من ثلاث نقاط دخول: البحث، والعرض، وملف مقدّم الخدمة',
    },
    {
      en: 'Two-tap slot picker built as a week strip rather than a calendar modal',
      ar: 'اختيار موعد بضغطتين عبر شريط أسبوعي بدل نافذة تقويم',
    },
    {
      en: 'Payment summary that gives the clinic-side amount the same weight as the online one',
      ar: 'ملخّص دفع يمنح المستحقّ في العيادة الوزن نفسه الممنوح للمسدَّد إلكترونيًّا',
    },
    {
      en: 'Offer cards with a fixed four-fact order, keeping 65 results scannable',
      ar: 'بطاقات عروض بترتيب ثابت لأربع معلومات، يجعل ٦٥ نتيجة سهلة المسح البصري',
    },
  ],
  outcome: null,
})

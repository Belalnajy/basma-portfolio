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
    ar: 'تطبيق حجز بيوضّح السعر اللي هتدفعه فعلًا — أونلاين وفي العيادة — قبل ما تضغط تأكيد.',
  },
  client: { en: 'Medicta', ar: 'Medicta' },
  industry: { en: 'Healthcare · Booking', ar: 'رعاية صحية · حجز مواعيد' },
  platform: 'mobile',
  market: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
  productLanguages: ['en'],
  year: 2026,
  role: {
    en: 'UI/UX Designer — mobile app redesign',
    ar: 'تصميم واجهات وتجربة مستخدم — إعادة تصميم تطبيق الموبايل',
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
        ar: 'الصفحة الرئيسية: ترحيب وبحث وتصنيفات خدمات وبانر عرض محدود وعروض حسب التخصّص ومقدّمي خدمة وإحصاءات.',
      },
      caption: {
        en: 'The home screen is organised by how people arrive: some know the specialty, some are hunting a discount, some want a provider they already trust. Each gets its own entry point above the fold or just below it.',
        ar: 'الشاشة الرئيسية مرتّبة حسب طريقة وصول الناس: في اللي عارف التخصّص، وفي اللي بيدوّر على خصم، وفي اللي عايز مقدّم خدمة يثق فيه. كل واحد له مدخل خاص فوق أو تحت الطية مباشرة.',
      },
      feature: true,
    },
    {
      image: 'medicta/offers-list',
      alt: {
        en: 'Offers list filtered to dentistry, showing 65 offers with discount badges, struck-through prices and validity dates.',
        ar: 'قائمة العروض مفلترة على طب الأسنان، وبتعرض ٦٥ عرضًا بشارات خصم وأسعار مشطوبة وتواريخ صلاحية.',
      },
      caption: {
        en: 'Every offer card answers the same four questions in the same order: what, how much off, what it costs now, and until when. Consistency is what makes 65 results scannable.',
        ar: 'كل كارت عرض بيرد على نفس الأربع أسئلة بنفس الترتيب: إيه العرض، الخصم كام، السعر دلوقتي كام، وصالح لحد إمتى. الاتساق هو اللي بيخلّي ٦٥ نتيجة قابلة للمسح السريع.',
      },
    },
    {
      image: 'medicta/offer-detail',
      alt: {
        en: 'Offer detail for a cosmetic dentistry package: banner, price with saving, description, date and time slot picker, payment summary.',
        ar: 'تفاصيل عرض لباقة تجميل أسنان: بانر، والسعر مع قيمة التوفير، والوصف، ومحدّد اليوم والوقت، وملخّص الدفع.',
      },
      caption: {
        en: 'The saving is stated as a number, not just a percentage, and it sits directly under the price it applies to.',
        ar: 'قيمة التوفير مكتوبة كرقم، مش نسبة بس، وموجودة تحت السعر اللي بتنطبق عليه مباشرة.',
      },
      feature: true,
    },
    {
      image: 'medicta/doctor-profile',
      alt: {
        en: 'Doctor profile with photo, rating, credentials, biography, service chips, slot picker and a payment summary splitting online and clinic payment.',
        ar: 'ملف طبيب بصورة وتقييم ومؤهلات ونبذة وشرائح خدمات ومحدّد مواعيد وملخّص دفع بيفصل بين الدفع أونلاين والدفع في العيادة.',
      },
      caption: {
        en: 'The payment summary is the screen I spent longest on: consultation fee, discount, what is paid online, and what is still owed at the clinic — four lines that prevent the most common booking complaint.',
        ar: 'ملخّص الدفع هو الجزء اللي أخد مني أطول وقت: سعر الكشف، والخصم، والمدفوع أونلاين، والمتبقّي في العيادة — أربع سطور بتمنع أكتر شكوى بتتكرّر في الحجز.',
      },
      feature: true,
    },
  ],
  overview: {
    en: 'Medicta lets patients in Saudi Arabia browse discounted medical offers by specialty, compare providers, and book a specific slot with a named doctor. I designed the iOS app: discovery, offer detail, provider profiles and the full booking-to-payment flow.',
    ar: 'Medicta بيخلّي المرضى في السعودية يتصفّحوا عروض طبية مخفّضة حسب التخصّص، ويقارنوا بين مقدّمي الخدمة، ويحجزوا موعد محدّد مع طبيب بالاسم. صمّمت تطبيق iOS: الاستكشاف، وتفاصيل العرض، وملفات الأطباء، ومسار الحجز والدفع كامل.',
  },
  challenge: {
    en: 'Medical booking apps lose people at the price. A discounted package, a consultation fee, a portion paid online and a remainder paid at the clinic — if any of that surfaces late, the booking is abandoned or the patient arrives expecting a different number. The flow had to make the final amounts unambiguous before the confirm button, without turning the screen into an invoice.',
    ar: 'تطبيقات الحجز الطبي بتخسر الناس عند السعر. باقة مخفّضة، وسعر كشف، وجزء مدفوع أونلاين، وباقي بيتدفع في العيادة — لو أي حاجة من دول ظهرت متأخّر، الحجز بيتلغي أو المريض بيوصل متوقّع رقم تاني. المسار كان لازم يوضّح المبالغ النهائية بلا لبس قبل زر التأكيد، من غير ما الشاشة تتحوّل لفاتورة.',
  },
  process: [
    {
      title: {
        en: 'Traced where bookings get abandoned',
        ar: 'تتبّعت المكان اللي الحجز بيتوقف عنده',
      },
      body: {
        en: 'I walked the flow from three starting points — a search, an offer banner, a provider profile — and marked every screen where a new number appears. Each of those was a potential drop-off, and each one needed the total to be visible rather than implied.',
        ar: 'مشيت المسار من ثلاث نقاط بداية — بحث، وبانر عرض، وملف مقدّم خدمة — وعلّمت كل شاشة بيظهر فيها رقم جديد. كل واحدة منهم نقطة تسرّب محتملة، وكل واحدة كانت محتاجة الإجمالي يبان مش يتفهم ضمنًا.',
      },
    },
    {
      title: {
        en: 'Made the slot picker the fastest step',
        ar: 'خلّيت اختيار الموعد أسرع خطوة',
      },
      body: {
        en: 'Days sit in a horizontal strip with the selected one clearly held, and times below it as a simple grid. No calendar modal, no scroll wheel — for a booking two weeks out at most, a week strip is faster and shows availability at a glance.',
        ar: 'الأيام في شريط أفقي واليوم المختار متعلّم بوضوح، والمواعيد تحته في شبكة بسيطة. من غير نافذة تقويم ولا عجلة اختيار — لحجز أقصاه أسبوعين، شريط الأسبوع أسرع وبيوضّح المتاح بنظرة.',
      },
    },
    {
      title: {
        en: 'Split the payment into four honest lines',
        ar: 'قسّمت الدفع لأربع سطور صريحة',
      },
      body: {
        en: 'Fee, discount, paid online, paid at clinic. The clinic line gets emphasis equal to the online one, because that is the number the patient will be asked for in person — the one an app is most tempted to hide.',
        ar: 'السعر، والخصم، والمدفوع أونلاين، والمدفوع في العيادة. سطر العيادة واخد نفس التأكيد بتاع سطر الأونلاين، لأن ده الرقم اللي هيتطلب من المريض وجهًا لوجه — وهو الرقم اللي التطبيقات بتميل لإخفائه.',
      },
    },
    {
      title: {
        en: 'Used teal to mean one thing only',
        ar: 'استخدمت اللون الأخضر المزرق لمعنى واحد بس',
      },
      body: {
        en: 'Teal marks progress and confirmation; red is reserved for discounts and limited-time markers. Because the two never trade roles, a patient learns the colour language in one screen and carries it through the rest of the flow.',
        ar: 'الأخضر المزرق بيعلّم التقدّم والتأكيد، والأحمر محجوز للخصومات والعروض المحدودة. وبما إن الاتنين ما بيتبادلوش الأدوار، المريض بيتعلّم لغة الألوان من شاشة واحدة وبيكمّل بيها باقي المسار.',
      },
    },
  ],
  solution: {
    en: 'A light, calm booking app where the money is never a surprise. Discovery is organised around how patients actually arrive, the slot picker takes two taps, and the payment breakdown states both what is charged now and what is owed later — in the same weight.',
    ar: 'تطبيق حجز فاتح وهادي، الفلوس فيه مش مفاجأة أبدًا. الاستكشاف مرتّب حسب طريقة وصول المرضى فعلًا، واختيار الموعد بضغطتين، وتفصيل الدفع بيوضّح المدفوع دلوقتي والمستحق بعدين — بنفس درجة الوضوح.',
  },
  highlights: [
    {
      en: 'Booking flow from three entry points: search, offer, and provider profile',
      ar: 'مسار حجز من ثلاث نقاط دخول: البحث، والعرض، وملف مقدّم الخدمة',
    },
    {
      en: 'Two-tap slot picker built as a week strip rather than a calendar modal',
      ar: 'اختيار موعد بضغطتين على شكل شريط أسبوعي بدل نافذة تقويم',
    },
    {
      en: 'Payment summary that gives the clinic-side amount the same weight as the online one',
      ar: 'ملخّص دفع بيدّي المبلغ المستحق في العيادة نفس وزن المدفوع أونلاين',
    },
    {
      en: 'Offer cards with a fixed four-fact order, keeping 65 results scannable',
      ar: 'كروت عروض بترتيب ثابت لأربع معلومات، بيخلّي ٦٥ نتيجة سهلة المسح',
    },
  ],
  outcome: null,
})

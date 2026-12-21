/* ==================================================================
   PERSONAL INFORMATION
   Based on the CV in public/cv (Myat-Thu-Hein-Resume-FullStack.pdf).
   Edit this file to update your name, links, photo, CV and bio.
   Text fields accept either a plain string or { en, my, th, ja }.
   Missing translations fall back to English automatically.
   ================================================================== */
import type { LanguageSkill, LocalizedString } from '@/types'

const photoDir = '/images/profile'

export const personalInfo = {
  name: 'Myat Thu Hein',
  initials: 'MTH',

  /** Professional focus (meta tags, typing animation in the hero) */
  roles: ['Full-Stack Software Developer', 'UI/UX Designer'],

  /** Roles cycled by the typing animation in the hero */
  typedRoles: ['Full-Stack Software Developer', 'UI/UX Designer'],

  /* Academic facts — the hero card and the About section read these values. */
  university: { en: 'Rangsit University', th: 'มหาวิทยาลัยรังสิต', ja: 'ランシット大学' } satisfies LocalizedString,
  major: {
    en: 'Computer Science',
    my: 'ကွန်ပျူတာသိပ္ပံ',
    th: 'วิทยาการคอมพิวเตอร์',
    ja: 'コンピュータサイエンス',
  } satisfies LocalizedString,
  degree: {
    en: 'B.Sc. Computer Science',
    my: 'B.Sc. ကွန်ပျူတာသိပ္ပံ',
    th: 'วท.บ. วิทยาการคอมพิวเตอร์',
    ja: 'コンピュータサイエンス学士（B.Sc.）',
  } satisfies LocalizedString,
  /** Current year of study (1 = first year). Shown as "Third Year", "ชั้นปีที่ 3", "3年生" … */
  academicYear: 3,
  expectedGraduation: 2028,
  location: {
    en: 'Pathum Thani, Thailand',
    my: 'Pathum Thani၊ ထိုင်းနိုင်ငံ',
    th: 'ปทุมธานี ประเทศไทย',
    ja: 'タイ・パトゥムターニー',
  } satisfies LocalizedString,

  /** What you are looking for (About section) */
  seeking: {
    en: 'Full-Stack Developer internship',
    my: 'Full-Stack Developer Internship',
    th: 'ฝึกงานตำแหน่ง Full-Stack Developer',
    ja: 'フルスタック開発者のインターンシップ',
  } satisfies LocalizedString,

  /** Internship availability from the CV (hero badge, About) */
  internshipAvailability: {
    en: 'June – September 2027 (4 months)',
    my: '၂၀၂၇ ဇွန် – စက်တင်ဘာ (၄ လ)',
    th: 'มิถุนายน – กันยายน 2027 (4 เดือน)',
    ja: '2027年6月〜9月（4か月）',
  } satisfies LocalizedString,

  /** Languages you speak (About section). Add, remove or reorder entries. */
  languages: [
    { name: { en: 'Burmese', my: 'မြန်မာ', th: 'พม่า', ja: 'ビルマ語' }, level: { en: 'Native', my: 'မိခင်ဘာသာ', th: 'ภาษาแม่', ja: 'ネイティブ' } },
    { name: { en: 'English', my: 'အင်္ဂလိပ်', th: 'อังกฤษ', ja: '英語' }, level: { en: 'Intermediate', my: 'အလယ်အလတ်', th: 'ระดับกลาง', ja: '中級' } },
    { name: { en: 'Thai', my: 'ထိုင်း', th: 'ไทย', ja: 'タイ語' }, level: { en: 'Conversational', my: 'စကားပြောဆိုနိုင်', th: 'สื่อสารได้', ja: '日常会話' } },
  ] satisfies LanguageSkill[],

  email: 'myatthuhein2883@gmail.com',
  /** Shown in the Contact section as a tap-to-call link. Delete this line to hide it. */
  phone: { display: '+66 92 670 7832', href: 'tel:+66926707832' },
  social: {
    github: { url: 'https://github.com/myat-thu-hein', handle: 'myat-thu-hein' },
    linkedin: { url: 'https://www.linkedin.com/in/myat-thu-hein', handle: 'in/myat-thu-hein' },
  },

  /** Your CV (PDF in /public/cv). To update it, replace the file and keep the name, or change both values. */
  cv: {
    url: '/cv/Myat-Thu-Hein-Resume-FullStack.pdf',
    fileName: 'Myat-Thu-Hein-Resume-FullStack.pdf',
  },

  /**
   * Profile photo (files in public/images/profile). To replace it, overwrite
   * scripts/source-images/profile.jpg and run `npm run images`.
   * If you rename these files, update the matching <link rel="preload"> in index.html.
   */
  photo: {
    width: 800,
    height: 1000,
    fallback: `${photoDir}/profile-800.jpg`,
    sources: {
      avif: `${photoDir}/profile-480.avif 480w, ${photoDir}/profile-800.avif 800w`,
      webp: `${photoDir}/profile-480.webp 480w, ${photoDir}/profile-800.webp 800w`,
      jpg: `${photoDir}/profile-480.jpg 480w, ${photoDir}/profile-800.jpg 800w`,
    },
    /** Rendered width of the portrait at each breakpoint (must match the preload in index.html) */
    sizes: '(min-width: 1280px) 384px, (min-width: 1024px) 328px, (min-width: 640px) 336px, 280px',
  },

  availability: {
    /** Set to true to show this availability badge in the hero and the Contact section */
    open: false,
    text: {
      en: 'Available for internships · June – September 2027',
      my: 'Internship အတွက် အဆင်သင့် · ၂၀၂၇ ဇွန် – စက်တင်ဘာ',
      th: 'พร้อมฝึกงาน · มิถุนายน – กันยายน 2027',
      ja: 'インターンシップ受付中 · 2027年6月〜9月',
    } satisfies LocalizedString,
  },

  headline: [
    {
      en: 'Building Digital Experiences.',
      my: 'ဒစ်ဂျစ်တယ် အတွေ့အကြုံများကို တည်ဆောက်ခြင်း။',
      th: 'สร้างสรรค์ประสบการณ์ดิจิทัล',
      ja: 'デジタル体験をつくる。',
    },
    {
      en: 'Designing Better Solutions.',
      my: 'ပိုမိုကောင်းမွန်သော ဖြေရှင်းချက်များကို ဒီဇိုင်းဆွဲခြင်း။',
      th: 'ออกแบบโซลูชันที่ดียิ่งขึ้น',
      ja: 'より良い解決策をデザインする。',
    },
    {
      en: 'Shipping Full-Stack Apps.',
      my: 'Full-Stack App များကို တည်ဆောက်ပြီး ထုတ်ပေးခြင်း။',
      th: 'สร้างและส่งมอบแอปแบบ Full-Stack',
      ja: 'フルスタックのアプリを届ける。',
    },
  ] satisfies LocalizedString[],

  /** Hero introduction (from the CV profile) */
  intro: {
    en: "I'm a third-year Computer Science student at Rangsit University. I build and deploy full-stack web apps with Next.js, React, TypeScript, NestJS, FastAPI and PostgreSQL, including real-time updates, authentication, payments, caching and AI features.",
    my: 'Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ တတိယနှစ် ကျောင်းသား ဖြစ်ပါသည်။ Next.js၊ React၊ TypeScript၊ NestJS၊ FastAPI နှင့် PostgreSQL တို့ဖြင့် Real-time Update၊ Authentication၊ Payment၊ Caching နှင့် AI Feature များ ပါဝင်သော Full-Stack Web App များကို တည်ဆောက်ပြီး Deploy လုပ်ပါသည်။',
    th: 'นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต สร้างและ deploy เว็บแอปแบบ Full-Stack ด้วย Next.js, React, TypeScript, NestJS, FastAPI และ PostgreSQL ทั้งการอัปเดตแบบเรียลไทม์ การยืนยันตัวตน การชำระเงิน การแคช และฟีเจอร์ AI',
    ja: 'ランシット大学コンピュータサイエンス専攻の3年生です。Next.js、React、TypeScript、NestJS、FastAPI、PostgreSQL を使い、リアルタイム更新、認証、決済、キャッシュ、AI 機能を備えたフルスタックの Web アプリを開発・デプロイしています。',
  } satisfies LocalizedString,

  /** About section (from the CV profile, projects and certifications) */
  bio: [
    {
      en: "I'm Myat Thu Hein, a third-year Computer Science student at Rangsit University, seeking a Full-Stack Developer internship.",
      my: 'Myat Thu Hein ဖြစ်ပါသည်။ Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ တတိယနှစ် ကျောင်းသားဖြစ်ပြီး Full-Stack Developer Internship ကို ရှာဖွေနေပါသည်။',
      th: 'Myat Thu Hein นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต กำลังมองหาโอกาสฝึกงานตำแหน่ง Full-Stack Developer',
      ja: 'Myat Thu Hein です。ランシット大学コンピュータサイエンス専攻の3年生で、フルスタック開発者のインターンシップを探しています。',
    },
    {
      en: 'I build full-stack web apps with Next.js, NestJS, FastAPI and PostgreSQL: a real-time point of sale system, an AI-powered multi-vendor marketplace, an AI interview coach and a document Q&A app. I have completed the IBM Full Stack Software Developer and Google UX Design professional certificates.',
      my: 'Next.js၊ NestJS၊ FastAPI နှင့် PostgreSQL တို့ဖြင့် Real-time POS စနစ်၊ AI ပါဝင်သော ဆိုင်ပေါင်းစုံ Marketplace၊ AI Interview Coach နှင့် စာရွက်စာတမ်း Q&A App စသည့် Full-Stack Web App များကို တည်ဆောက်ထားပါသည်။ IBM Full Stack Software Developer နှင့် Google UX Design Professional Certificate များကို ရရှိထားပါသည်။',
      th: 'สร้างเว็บแอปแบบ Full-Stack ด้วย Next.js, NestJS, FastAPI และ PostgreSQL ได้แก่ ระบบขายหน้าร้านแบบเรียลไทม์ มาร์เก็ตเพลสหลายร้านค้าที่ขับเคลื่อนด้วย AI โค้ชสัมภาษณ์งานด้วย AI และแอปถาม-ตอบจากเอกสาร และสำเร็จหลักสูตร IBM Full Stack Software Developer และ Google UX Design Professional Certificate',
      ja: 'Next.js、NestJS、FastAPI、PostgreSQL を使って、リアルタイム POS システム、AI を活用したマルチベンダー型マーケットプレイス、AI 面接コーチ、ドキュメント Q&A アプリといったフルスタックの Web アプリを開発してきました。IBM Full Stack Software Developer と Google UX Design のプロフェッショナル認定を取得しています。',
    },
    {
      en: "I'm available for an internship from June to September 2027 (4 months).",
      my: '၂၀၂၇ ခုနှစ် ဇွန်လမှ စက်တင်ဘာလအထိ (၄ လ) Internship အတွက် အဆင်သင့်ဖြစ်ပါသည်။',
      th: 'พร้อมฝึกงานตั้งแต่เดือนมิถุนายนถึงกันยายน 2027 (4 เดือน)',
      ja: '2027年6月から9月まで（4か月間）インターンシップが可能です。',
    },
  ] satisfies LocalizedString[],
}

export type PersonalInfo = typeof personalInfo

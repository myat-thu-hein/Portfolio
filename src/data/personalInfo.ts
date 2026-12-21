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
  roles: ['Software Engineer Intern', 'Full-Stack Developer', 'AI-powered Apps'],

  /** Roles cycled by the typing animation in the hero */
  typedRoles: ['Software Engineer Intern', 'Full-Stack Developer', 'AI-powered Apps'],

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
    en: 'Software Engineer internship',
    my: 'Software Engineer Internship',
    th: 'ฝึกงานตำแหน่ง Software Engineer',
    ja: 'ソフトウェアエンジニアのインターンシップ',
  } satisfies LocalizedString,

  /** Languages you speak (About section). Add, remove or reorder entries. */
  languages: [
    { name: { en: 'Burmese', my: 'မြန်မာ', th: 'พม่า', ja: 'ビルマ語' }, level: { en: 'Native', my: 'မိခင်ဘာသာ', th: 'ภาษาแม่', ja: 'ネイティブ' } },
    { name: { en: 'English', my: 'အင်္ဂလိပ်', th: 'อังกฤษ', ja: '英語' }, level: { en: 'Intermediate', my: 'အလယ်အလတ်', th: 'ระดับกลาง', ja: '中級' } },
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
      en: 'Available for internships',
      my: 'Internship အတွက် အဆင်သင့်',
      th: 'พร้อมฝึกงาน',
      ja: 'インターンシップ受付中',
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
    en: "I'm a third-year Computer Science student at Rangsit University. I build and deploy full-stack apps with React, Next.js, TypeScript, Node.js, NestJS, Python and PostgreSQL, and I build AI into them, including an AI interview coach that gives learners scored feedback.",
    my: 'Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ တတိယနှစ် ကျောင်းသား ဖြစ်ပါသည်။ React၊ Next.js၊ TypeScript၊ Node.js၊ NestJS၊ Python နှင့် PostgreSQL တို့ဖြင့် Full-Stack App များကို တည်ဆောက်ပြီး Deploy လုပ်ကာ သင်ယူသူများအား အမှတ်ပေး Feedback ပြန်ပေးသည့် AI Interview Coach ကဲ့သို့ AI ကိုလည်း ထည့်သွင်းပါသည်။',
    th: 'นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต สร้างและ deploy แอปแบบ Full-Stack ด้วย React, Next.js, TypeScript, Node.js, NestJS, Python และ PostgreSQL พร้อมผสาน AI เข้าไปในแอป เช่น โค้ชสัมภาษณ์งานด้วย AI ที่ให้ฟีดแบ็กพร้อมคะแนนแก่ผู้เรียน',
    ja: 'ランシット大学コンピュータサイエンス専攻の3年生です。React、Next.js、TypeScript、Node.js、NestJS、Python、PostgreSQL でフルスタックのアプリを開発・デプロイし、学習者にスコア付きのフィードバックを返す AI 面接コーチのように、アプリに AI を組み込んでいます。',
  } satisfies LocalizedString,

  /** About section (from the CV profile, projects and certifications) */
  bio: [
    {
      en: "I'm Myat Thu Hein, a third-year Computer Science student at Rangsit University, seeking a Software Engineer internship.",
      my: 'Myat Thu Hein ဖြစ်ပါသည်။ Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ တတိယနှစ် ကျောင်းသားဖြစ်ပြီး Software Engineer Internship ကို ရှာဖွေနေပါသည်။',
      th: 'Myat Thu Hein นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต กำลังมองหาโอกาสฝึกงานตำแหน่ง Software Engineer',
      ja: 'Myat Thu Hein です。ランシット大学コンピュータサイエンス専攻の3年生で、ソフトウェアエンジニアのインターンシップを探しています。',
    },
    {
      en: 'I build and deploy full-stack apps and build AI into them: an AI interview coach that gives learners scored feedback, a document Q&A app that uses RAG, an AI-powered multi-vendor marketplace and a real-time point of sale system with AI demand forecasting. I hold the IBM Full Stack Software Developer Professional Certificate.',
      my: 'AI ပါဝင်သော Full-Stack App များကို တည်ဆောက်ပြီး Deploy လုပ်ပါသည် — သင်ယူသူများအား အမှတ်ပေး Feedback ပြန်ပေးသည့် AI Interview Coach၊ RAG ကို အသုံးပြုသော စာရွက်စာတမ်း Q&A App၊ AI ပါဝင်သော ဆိုင်ပေါင်းစုံ Marketplace နှင့် AI ဖြင့် ဝယ်လိုအားကို ခန့်မှန်းပေးသော Real-time POS စနစ်။ IBM Full Stack Software Developer Professional Certificate ကို ရရှိထားပါသည်။',
      th: 'สร้างและ deploy แอปแบบ Full-Stack ที่ผสาน AI ได้แก่ โค้ชสัมภาษณ์งานด้วย AI ที่ให้ฟีดแบ็กพร้อมคะแนนแก่ผู้เรียน แอปถาม-ตอบจากเอกสารด้วย RAG มาร์เก็ตเพลสหลายร้านค้าที่ขับเคลื่อนด้วย AI และระบบขายหน้าร้านแบบเรียลไทม์ที่พยากรณ์ความต้องการด้วย AI และได้รับ IBM Full Stack Software Developer Professional Certificate',
      ja: 'AI を組み込んだフルスタックのアプリを開発・デプロイしてきました。学習者にスコア付きフィードバックを返す AI 面接コーチ、RAG を使ったドキュメント Q&A アプリ、AI を活用したマルチベンダー型マーケットプレイス、AI による需要予測を備えたリアルタイム POS システムです。IBM Full Stack Software Developer プロフェッショナル認定を取得しています。',
    },
  ] satisfies LocalizedString[],
}

export type PersonalInfo = typeof personalInfo

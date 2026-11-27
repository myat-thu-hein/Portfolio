/* ==================================================================
   PERSONAL INFORMATION
   Edit this file to update your name, links, photo, CV and bio.
   Text fields accept either a plain string or { en, my, th, ja }.
   Missing translations fall back to English automatically.
   ================================================================== */
import type { LanguageSkill, LocalizedString } from '@/types'

const photoDir = '/images/profile'

export const personalInfo = {
  name: 'Myat Thu Hein',
  initials: 'MTH',

  /** Professional interests (CV title, meta tags). The hero shows the translated
      versions from the dictionaries (hero.interests) plus "Currently learning". */
  roles: ['Full-Stack Software Developer', 'UI/UX Designer', 'IT Support Specialist'],

  /** Roles cycled by the typing animation in the hero */
  typedRoles: ['Full-Stack Software Developer', 'UI/UX Designer', 'IT Support Specialist'],

  /** What you are studying right now (shown as "Currently learning", never as experience) */
  currentlyLearning: { en: 'Cloud Computing', ja: 'クラウドコンピューティング' } satisfies LocalizedString,

  /* Single source of truth for your academic facts — the hero, About, Education and
     Contact sections all read these values. */
  university: { en: 'Rangsit University', th: 'มหาวิทยาลัยรังสิต', ja: 'ランシット大学' } satisfies LocalizedString,
  major: {
    en: 'Computer Science',
    my: 'ကွန်ပျူတာသိပ္ပံ',
    th: 'วิทยาการคอมพิวเตอร์',
    ja: 'コンピュータサイエンス',
  } satisfies LocalizedString,
  /** Current year of study (1 = first year). Shown as "Third Year", "ชั้นปีที่ 3", "3年生" … */
  academicYear: 3,
  expectedGraduation: 2028,
  location: { en: 'Thailand', my: 'ထိုင်းနိုင်ငံ', th: 'ประเทศไทย', ja: 'タイ' } satisfies LocalizedString,
  careerInterest: {
    en: 'Software Development, UI/UX & IT Support Internships',
    my: 'Software Development၊ UI/UX နှင့် IT Support Internship များ',
    th: 'การฝึกงานด้านพัฒนาซอฟต์แวร์ UI/UX และไอทีซัพพอร์ต',
    ja: 'ソフトウェア開発・UI/UX・ITサポートのインターンシップ',
  } satisfies LocalizedString,

  /**
   * Languages you speak (shown in the CV's Languages section).
   * Add, remove or reorder entries; `level` is free text such as Native,
   * Fluent, Intermediate, Conversational, Basic or JLPT N4.
   */
  languages: [
    { name: 'Burmese', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
    { name: 'Thai', level: 'Conversational' },
    { name: 'Japanese', level: 'Conversational' },
  ] satisfies LanguageSkill[],

  email: 'myatthuhein2883@gmail.com',
  social: {
    github: { url: 'https://github.com/myat-thu-hein', handle: 'myat-thu-hein' },
    linkedin: { url: 'https://www.linkedin.com/in/myat-thu-hein', handle: 'in/myat-thu-hein' },
  },

  /**
   * CV (PDF). `npm run cv` regenerates public/cv/Myat-Thu-Hein-CV.pdf from the data in
   * src/data (this file, skills, projects, education, strengths, certifications), so
   * the CV and the website never disagree. To use your own PDF instead, put it in
   * /public/cv and update the path + file name here.
   */
  cv: {
    url: '/cv/Myat-Thu-Hein-CV.pdf',
    fileName: 'Myat-Thu-Hein-CV.pdf',
    /** Show your photo in the CV header (common in Thailand; set false for a text-only CV) */
    includePhoto: true,
    /** Your live portfolio address, printed on the CV (leave empty until the site is deployed) */
    portfolioUrl: '',
    /** Profile paragraph at the top of the generated CV (English) */
    summary:
      'Third-year Computer Science student at Rangsit University seeking an internship in full-stack software development, UI/UX design or IT support. I enjoy turning ideas into practical, user-friendly solutions and am currently learning cloud computing.',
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
    sizes: '(min-width: 1024px) 384px, (min-width: 640px) 336px, 280px',
  },

  availability: {
    /** Set to false to hide the "open to internships" badge */
    open: true,
    text: {
      en: 'Open to internship opportunities in Thailand',
      my: 'ထိုင်းနိုင်ငံရှိ Internship အခွင့်အလမ်းများအတွက် အဆင်သင့်ဖြစ်ပါသည်',
      th: 'พร้อมรับโอกาสฝึกงานในประเทศไทย',
      ja: 'タイでのインターンシップ先を探しています',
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
      en: 'Connecting Technology.',
      my: 'နည်းပညာကို ချိတ်ဆက်ခြင်း။',
      th: 'เชื่อมโยงเทคโนโลยี',
      ja: 'テクノロジーをつなぐ。',
    },
  ] satisfies LocalizedString[],

  intro: {
    en: "I'm a third-year Computer Science student at Rangsit University who enjoys turning ideas into practical, user-friendly solutions, from writing code and designing interfaces to keeping systems running smoothly.",
    my: 'Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်ကို တတိယနှစ် သင်ယူနေသူ ဖြစ်ပါသည်။ Code ရေးခြင်းနှင့် Interface ဒီဇိုင်းဆွဲခြင်းမှသည် စနစ်များ ချောမွေ့စွာ လည်ပတ်စေခြင်းအထိ စိတ်ကူးများကို လက်တွေ့အသုံးဝင်ပြီး အသုံးပြုရလွယ်ကူသော ဖြေရှင်းချက်များအဖြစ် ပြောင်းလဲရခြင်းကို နှစ်သက်ပါသည်။',
    th: 'นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต ที่ชอบเปลี่ยนไอเดียให้เป็นโซลูชันที่ใช้งานได้จริงและใช้งานง่าย ตั้งแต่การเขียนโค้ดและการออกแบบอินเทอร์เฟซ ไปจนถึงการดูแลให้ระบบทำงานได้อย่างราบรื่น',
    ja: 'ランシット大学でコンピュータサイエンスを専攻する3年生です。コードを書くこと、インターフェースをデザインすること、そしてシステムを安定して動かすことまで、アイデアを実用的で使いやすいソリューションに変えることが好きです。',
  } satisfies LocalizedString,

  bio: [
    {
      en: "I'm Myat Thu Hein, a third-year Computer Science student at Rangsit University, expected to graduate in 2028. My professional interests are full-stack software development, UI/UX design and IT support, and I'm currently learning cloud computing.",
      my: 'Myat Thu Hein ဖြစ်ပါသည်။ Rangsit University တွင် ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်ကို တတိယနှစ် သင်ယူနေပြီး ၂၀၂၈ ခုနှစ်တွင် ဘွဲ့ရရန် မျှော်မှန်းထားပါသည်။ Full-Stack ဆော့ဖ်ဝဲဖွံ့ဖြိုးရေး၊ UI/UX ဒီဇိုင်းနှင့် IT ပံ့ပိုးမှုတို့ကို စိတ်ဝင်စားပြီး လက်ရှိတွင် Cloud Computing ကို လေ့လာနေပါသည်။',
      th: 'Myat Thu Hein นักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยรังสิต คาดว่าจะสำเร็จการศึกษาในปี 2028 สนใจด้านการพัฒนาซอฟต์แวร์แบบ Full-Stack การออกแบบ UI/UX และไอทีซัพพอร์ต และขณะนี้กำลังเรียนรู้ Cloud Computing',
      ja: 'Myat Thu Hein です。ランシット大学コンピュータサイエンス専攻の3年生で、2028年に卒業予定です。フルスタックのソフトウェア開発、UI/UXデザイン、ITサポートに関心があり、現在はクラウドコンピューティングを学んでいます。',
    },
    {
      en: "I enjoy building applications, designing interfaces that are easy to use and solving hardware and software problems. I'm looking for an internship where I can apply what I've learned, gain practical industry experience and contribute to real projects.",
      my: 'Application များ တည်ဆောက်ခြင်း၊ အသုံးပြုရလွယ်ကူသော Interface များ ဒီဇိုင်းဆွဲခြင်းနှင့် Hardware၊ Software ပြဿနာများကို ဖြေရှင်းခြင်းတို့ကို နှစ်သက်ပါသည်။ သင်ယူထားသည်များကို လက်တွေ့အသုံးချနိုင်မည့်၊ လုပ်ငန်းခွင် အတွေ့အကြုံ ရရှိနိုင်မည့်နှင့် လက်တွေ့ ပရောဂျက်များတွင် ပါဝင်ကူညီနိုင်မည့် Internship အခွင့်အလမ်းကို ရှာဖွေနေပါသည်။',
      th: 'ชอบสร้างแอปพลิเคชัน ออกแบบส่วนติดต่อผู้ใช้ที่ใช้งานง่าย และแก้ไขปัญหาด้านฮาร์ดแวร์และซอฟต์แวร์ กำลังมองหาโอกาสฝึกงานที่จะได้นำความรู้ไปใช้ สั่งสมประสบการณ์จริงในอุตสาหกรรม และมีส่วนร่วมในโปรเจกต์จริง',
      ja: 'アプリケーションの開発、使いやすいインターフェースのデザイン、ハードウェアやソフトウェアの問題解決が好きです。学んだことを実践に活かし、業界での実務経験を積みながら、実際のプロジェクトに貢献できるインターンシップを探しています。',
    },
  ] satisfies LocalizedString[],
}

export type PersonalInfo = typeof personalInfo

/* ==================================================================
   SKILLS
   Taken from the Technical Skills section of the CV, plus the UI/UX
   practice covered by the Google UX Design certificate.
   Each category is one card in the Skills section; every skill name
   also appears in the 3D skill sphere (icons come from TechIcon).
   ================================================================== */
import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'fullstack',
    theme: 'blue',
    title: {
      en: 'Full-Stack Development',
      my: 'Full-Stack ဆော့ဖ်ဝဲ ဖွံ့ဖြိုးရေး',
      th: 'การพัฒนาแบบ Full-Stack',
      ja: 'フルスタック開発',
    },
    description: {
      en: 'Building and deploying complete web apps: responsive frontends, REST APIs, authentication, databases and real-time features.',
      my: 'Responsive Frontend၊ REST API၊ Authentication၊ Database နှင့် Real-time Feature များ ပါဝင်သော Web App အပြည့်အစုံကို တည်ဆောက်ပြီး Deploy လုပ်ခြင်း။',
      th: 'สร้างและ deploy เว็บแอปครบวงจร ทั้ง Frontend แบบ Responsive, REST API, การยืนยันตัวตน, ฐานข้อมูล และฟีเจอร์แบบเรียลไทม์',
      ja: 'レスポンシブなフロントエンド、REST API、認証、データベース、リアルタイム機能まで、Web アプリ全体を開発・デプロイします。',
    },
    groups: [
      {
        label: 'frontend',
        skills: [
          { name: 'HTML5' },
          { name: 'CSS3' },
          { name: 'React.js' },
          { name: 'TypeScript' },
          { name: 'Next.js' },
          { name: 'Tailwind CSS' },
          { name: 'Responsive Design' },
        ],
      },
      {
        label: 'backend',
        skills: [
          { name: 'Node.js' },
          { name: 'NestJS' },
          { name: 'Express.js' },
          { name: 'Python' },
          { name: 'FastAPI' },
          { name: 'Flask' },
          { name: 'Django' },
          { name: 'Java (OOP)' },
          { name: 'RESTful APIs' },
          { name: 'Auth.js' },
          { name: 'JWT' },
          { name: 'Role-based access' },
        ],
      },
      {
        label: 'database',
        skills: [
          { name: 'PostgreSQL' },
          { name: 'MySQL' },
          { name: 'MongoDB' },
          { name: 'SQL' },
          { name: 'Prisma' },
          { name: 'Drizzle ORM' },
          { name: 'Database design' },
        ],
      },
      {
        label: 'tools',
        skills: [
          { name: 'Git' },
          { name: 'GitHub' },
          { name: 'Docker' },
          { name: 'Linux & command line' },
          { name: 'Vercel' },
          { name: 'Render' },
        ],
      },
    ],
  },
  {
    id: 'uiux',
    theme: 'violet',
    title: {
      en: 'UI/UX Design',
      my: 'UI/UX ဒီဇိုင်း',
      th: 'การออกแบบ UI/UX',
      ja: 'UI/UXデザイン',
    },
    description: {
      en: 'User-centred design practice from the Google UX Design professional certificate: understanding users, then designing and testing clear, accessible interfaces.',
      my: 'Google UX Design Professional Certificate မှ အသုံးပြုသူကို ဗဟိုပြုသော ဒီဇိုင်းနည်းလမ်းများ — အသုံးပြုသူများကို နားလည်ပြီး ရှင်းလင်း၍ လူတိုင်းအသုံးပြုနိုင်သော Interface များကို ဒီဇိုင်းဆွဲ စမ်းသပ်ခြင်း။',
      th: 'แนวทางการออกแบบที่ยึดผู้ใช้เป็นศูนย์กลางจากหลักสูตร Google UX Design Professional Certificate: ทำความเข้าใจผู้ใช้ แล้วออกแบบและทดสอบอินเทอร์เฟซที่ชัดเจนและเข้าถึงได้',
      ja: 'Google UX Design プロフェッショナル認定で学んだユーザー中心設計：ユーザーを理解し、わかりやすくアクセシブルなインターフェースを設計・検証します。',
    },
    groups: [
      {
        label: 'practices',
        skills: [
          { name: 'User Research' },
          { name: 'User Personas' },
          { name: 'User Journey Mapping' },
          { name: 'Wireframing' },
          { name: 'Prototyping' },
          { name: 'Usability Testing' },
          { name: 'Design Systems' },
          { name: 'Responsive Interface Design' },
        ],
      },
      {
        label: 'designTools',
        skills: [{ name: 'Figma' }],
      },
    ],
  },
]

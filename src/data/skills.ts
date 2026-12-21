/* ==================================================================
   SKILLS
   Taken from the Technical Skills section of the CV (same groups and
   order), plus the UI/UX practice covered by the Google UX Design
   certificate. Each category is one block in the Skills section;
   icons come from TechIcon (src/components/ui/techIcons.ts).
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
      en: 'Building and deploying complete web apps: responsive frontends, REST APIs, authentication, databases, real-time features and AI integration.',
      my: 'Responsive Frontend၊ REST API၊ Authentication၊ Database၊ Real-time Feature နှင့် AI ပေါင်းစပ်မှုများ ပါဝင်သော Web App အပြည့်အစုံကို တည်ဆောက်ပြီး Deploy လုပ်ခြင်း။',
      th: 'สร้างและ deploy เว็บแอปครบวงจร ทั้ง Frontend แบบ Responsive, REST API, การยืนยันตัวตน, ฐานข้อมูล, ฟีเจอร์แบบเรียลไทม์ และการผสานรวม AI',
      ja: 'レスポンシブなフロントエンド、REST API、認証、データベース、リアルタイム機能、AI 連携まで、Web アプリ全体を開発・デプロイします。',
    },
    groups: [
      {
        label: 'languages',
        skills: [
          { name: 'TypeScript' },
          { name: 'JavaScript' },
          { name: 'Python' },
          { name: 'SQL' },
          { name: 'Java' },
          { name: 'HTML5' },
          { name: 'CSS3' },
        ],
      },
      {
        label: 'frontend',
        skills: [
          { name: 'React.js' },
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
          { name: 'FastAPI' },
          { name: 'Django' },
          { name: 'RESTful APIs' },
          { name: 'Server-Sent Events' },
          { name: 'Auth.js' },
          { name: 'JWT' },
        ],
      },
      {
        label: 'database',
        skills: [
          { name: 'PostgreSQL' },
          { name: 'MySQL' },
          { name: 'MongoDB' },
          { name: 'Redis' },
          { name: 'Prisma' },
          { name: 'Drizzle ORM' },
          { name: 'pgvector' },
        ],
      },
      {
        label: 'ai',
        skills: [
          { name: 'LLM APIs' },
          { name: 'Claude API' },
          { name: 'Vercel AI SDK' },
          { name: 'RAG' },
          { name: 'Embeddings' },
          { name: 'Vector search' },
        ],
      },
      {
        label: 'tools',
        skills: [
          { name: 'Git' },
          { name: 'GitHub' },
          { name: 'Docker' },
          { name: 'Linux (certified)' },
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

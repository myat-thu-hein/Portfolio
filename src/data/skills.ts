/* ==================================================================
   SKILLS
   One card per professional interest, plus the area you are
   currently learning (`learning: true`), which is shown with a
   "Currently learning" label instead of being presented as experience.
   Category ids are linked from the hero (#skills-<id>).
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
      en: 'Interested in building responsive user interfaces, developing backend services, designing APIs, and working with relational databases to create functional applications.',
      my: 'Responsive ဖြစ်သော User Interface များ တည်ဆောက်ခြင်း၊ Backend ဝန်ဆောင်မှုများ ဖန်တီးခြင်း၊ API များ ဒီဇိုင်းဆွဲခြင်းနှင့် Relational Database များကို အသုံးပြု၍ လက်တွေ့အသုံးချနိုင်သော Application များ ဖန်တီးခြင်းကို စိတ်ဝင်စားပါသည်။',
      th: 'สนใจการสร้างส่วนติดต่อผู้ใช้แบบ Responsive การพัฒนาบริการฝั่ง Backend การออกแบบ API และการทำงานกับฐานข้อมูลเชิงสัมพันธ์ เพื่อสร้างแอปพลิเคชันที่ใช้งานได้จริง',
      ja: 'レスポンシブなユーザーインターフェースの構築、バックエンドサービスの開発、APIの設計、リレーショナルデータベースの活用を通じて、実際に機能するアプリケーションをつくることに関心があります。',
    },
    groups: [
      {
        label: 'frontend',
        skills: [
          { name: 'HTML5' },
          { name: 'CSS3' },
          { name: 'JavaScript' },
          { name: 'TypeScript' },
          { name: 'React' },
          { name: 'Responsive Web Design' },
        ],
      },
      {
        label: 'backend',
        skills: [{ name: 'Python' }, { name: 'Node.js' }, { name: 'Express.js' }, { name: 'REST APIs' }],
      },
      {
        label: 'database',
        skills: [{ name: 'MySQL' }, { name: 'PostgreSQL' }],
      },
      {
        label: 'tools',
        skills: [{ name: 'Git and GitHub' }],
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
      en: 'Passionate about understanding user needs and creating intuitive, accessible, and visually engaging digital experiences.',
      my: 'အသုံးပြုသူများ၏ လိုအပ်ချက်များကို နားလည်ပြီး အလွယ်တကူ အသုံးပြုနိုင်သော၊ လူတိုင်း လက်လှမ်းမီသော၊ ဆွဲဆောင်မှုရှိသော ဒစ်ဂျစ်တယ် အတွေ့အကြုံများ ဖန်တီးခြင်းကို စိတ်အားထက်သန်ပါသည်။',
      th: 'มุ่งมั่นที่จะเข้าใจความต้องการของผู้ใช้ และสร้างประสบการณ์ดิจิทัลที่ใช้งานง่าย เข้าถึงได้ทุกคน และดึงดูดสายตา',
      ja: 'ユーザーのニーズを深く理解し、直感的でアクセシブル、かつ視覚的に魅力あるデジタル体験をつくることに情熱を持っています。',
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
        label: 'tools',
        skills: [{ name: 'Figma' }],
      },
    ],
  },
  {
    id: 'it',
    theme: 'emerald',
    title: {
      en: 'IT Support',
      my: 'IT ပံ့ပိုးမှု',
      th: 'ไอทีซัพพอร์ต',
      ja: 'ITサポート',
    },
    description: {
      en: 'Interested in maintaining reliable IT environments, troubleshooting technical issues, understanding networking, and supporting users.',
      my: 'စိတ်ချရသော IT ပတ်ဝန်းကျင်များကို ထိန်းသိမ်းခြင်း၊ နည်းပညာဆိုင်ရာ ပြဿနာများကို ဖြေရှင်းခြင်း၊ Networking ကို နားလည်ခြင်းနှင့် အသုံးပြုသူများကို ကူညီပံ့ပိုးခြင်းကို စိတ်ဝင်စားပါသည်။',
      th: 'สนใจการดูแลระบบไอทีให้มีเสถียรภาพ การแก้ไขปัญหาทางเทคนิค การทำความเข้าใจระบบเครือข่าย และการให้การสนับสนุนผู้ใช้',
      ja: '安定したIT環境の維持、技術的な問題のトラブルシューティング、ネットワークの理解、そしてユーザーサポートに関心があります。',
    },
    groups: [
      {
        label: 'support',
        skills: [
          { name: 'Windows Troubleshooting' },
          { name: 'Hardware and Software Troubleshooting' },
          { name: 'Operating System Installation' },
          { name: 'Computer Maintenance' },
          { name: 'User Account Management' },
          { name: 'Linux Fundamentals' },
        ],
      },
      {
        label: 'networking',
        skills: [
          { name: 'Network Troubleshooting' },
          { name: 'Networking Fundamentals' },
          { name: 'TCP/IP Fundamentals' },
          { name: 'DNS Fundamentals' },
        ],
      },
    ],
  },
  {
    id: 'cloud',
    theme: 'cyan',
    learning: true,
    title: {
      en: 'Cloud Computing',
      ja: 'クラウドコンピューティング',
    },
    description: {
      en: 'Building a foundation in cloud platforms, deployment and containers alongside my degree.',
      my: 'ဘွဲ့သင်တန်းနှင့်အတူ Cloud Platform များ၊ Deployment နှင့် Container များ၏ အခြေခံများကို လက်ရှိ လေ့လာနေပါသည်။',
      th: 'กำลังเรียนรู้พื้นฐานของแพลตฟอร์มคลาวด์ การ Deploy และคอนเทนเนอร์ ควบคู่ไปกับการเรียนในมหาวิทยาลัย',
      ja: '大学での学びと並行して、クラウドプラットフォーム、デプロイ、コンテナの基礎を現在学んでいます。',
    },
    groups: [
      {
        label: 'topics',
        skills: [
          { name: 'Cloud Computing Fundamentals' },
          { name: 'Amazon Web Services (AWS)' },
          { name: 'Cloud Deployment' },
          { name: 'Docker' },
          { name: 'CI/CD Fundamentals' },
        ],
      },
    ],
  },
]

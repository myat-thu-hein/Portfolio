/* ==================================================================
   PROJECTS
   Shown as cards in the "Selected Projects" section, in this order.
   Descriptions and technologies come from each repository's README.

   Fields
     title, summary        Name and a 1–2 sentence description ({ en, my, th, ja } or a plain string)
     cvSummary             Optional one-line version used on the CV (keeps the CV on one page)
     technologies          Shown as tags (the first 6 are visible, the rest behind "+N")
     links.github/demo     Each button only appears when its link is set
     thumbnail             16:10 image in /public/images/projects (640px wide);
                           thumbnailSrcSet adds a sharper 1280px version
     caseStudy (optional)  Adds a "Case study" button and a page at /projects/<slug>.
                           See ProjectCaseStudy in src/types/index.ts for the fields.

   To replace a thumbnail: put a 16:10 screenshot at 640px and 1280px width in
   /public/images/projects/ (WebP works best) and update the paths below.
   ================================================================== */
import type { Project, ProjectCategory } from '@/types'

const thumb = (slug: string) => ({
  thumbnail: `/images/projects/${slug}-640.webp`,
  thumbnailSrcSet: `/images/projects/${slug}-640.webp 640w, /images/projects/${slug}-1280.webp 1280w`,
})

export const projects: Project[] = [
  {
    slug: 'docchat',
    title: 'DocChat',
    summary: {
      en: 'Chat with your documents and trust every answer. Upload PDFs, Word files and notes, ask questions in plain language, and get streamed AI answers that cite the exact page they came from.',
      my: 'သင့်စာရွက်စာတမ်းများနှင့် စကားပြောပြီး အဖြေတိုင်းကို ယုံကြည်စိတ်ချနိုင်စေသော Application ဖြစ်ပါသည်။ PDF၊ Word ဖိုင်များနှင့် မှတ်စုများကို Upload လုပ်ကာ ရိုးရိုးစကားဖြင့် မေးခွန်းမေးပြီး ကိုးကားထားသော စာမျက်နှာကို တိကျစွာ ဖော်ပြသည့် AI အဖြေများကို Stream ဖြင့် ရယူနိုင်ပါသည်။',
      th: 'แชทกับเอกสารของคุณและเชื่อถือได้ทุกคำตอบ อัปโหลดไฟล์ PDF, Word และโน้ต ถามคำถามด้วยภาษาธรรมดา แล้วรับคำตอบจาก AI แบบสตรีมที่อ้างอิงหน้าที่มาอย่างแม่นยำ',
      ja: 'ドキュメントと対話し、すべての回答を確かめられるアプリ。PDF・Word ファイル・ノートをアップロードして普段の言葉で質問すると、AI が出典ページを明示した回答をストリーミングで返します。',
    },
    cvSummary: 'AI document chat: ask questions about PDFs, Word files and notes; answers cite the exact page.',
    categories: ['fullstack'],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Celery', 'Redis'],
    ...thumb('docchat'),
    links: {
      // The GitHub repository is private, so visitors would get a 404 page. Make it public on GitHub
      // (Settings → General → Danger Zone → Change visibility), then uncomment this line:
      // github: 'https://github.com/myat-thu-hein/docchat',
      demo: 'https://docchat-phi-nine.vercel.app/',
    },
  },
  {
    slug: 'ai-interview-coach',
    title: 'AI Interview Coach',
    summary: {
      en: 'Practise job interviews with an AI interviewer, by voice or text, and get an honest, scored feedback report with quotes from your own answers and improved example answers.',
      my: 'AI အင်တာဗျူးသူနှင့် အသံ သို့မဟုတ် စာသားဖြင့် အလုပ်အင်တာဗျူးကို လေ့ကျင့်ပြီး သင့်အဖြေများမှ ကိုးကားချက်များနှင့် ပိုမိုကောင်းမွန်သော နမူနာအဖြေများ ပါဝင်သည့် ရိုးသားသော အမှတ်ပေး Feedback Report ကို ရယူနိုင်ပါသည်။',
      th: 'ฝึกสัมภาษณ์งานกับผู้สัมภาษณ์ AI ด้วยเสียงหรือข้อความ แล้วรับรายงานผลพร้อมคะแนนอย่างตรงไปตรงมา ที่ยกคำตอบของคุณมาอ้างอิงและมีตัวอย่างคำตอบที่ดีขึ้น',
      ja: 'AI 面接官と音声またはテキストで模擬面接を行い、自分の回答の引用と改善した回答例を含む、率直なスコア付きフィードバックレポートを受け取れます。',
    },
    cvSummary: 'AI mock interviews by voice or text, with a scored feedback report and improved example answers.',
    categories: ['fullstack'],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Auth.js', 'Vercel AI SDK', 'Recharts'],
    ...thumb('ai-interview-coach'),
    links: {
      github: 'https://github.com/myat-thu-hein/AI-Interview-Coach',
      demo: 'https://ai-interview-coach-zeta-ten.vercel.app/',
    },
  },
  {
    slug: 'shopshare',
    title: 'ShopShare',
    summary: {
      en: 'A multi-vendor marketplace where shoppers describe what they want in their own words. ShopShare turns the sentence into filters, searches every store at once and shows what it understood.',
      my: 'ဝယ်သူများက လိုချင်သည့်အရာကို ကိုယ်ပိုင်စကားဖြင့် ဖော်ပြနိုင်သော ဆိုင်ပေါင်းများစွာ ပါဝင်သည့် Marketplace ဖြစ်ပါသည်။ ShopShare က ထိုစာကြောင်းကို Filter များအဖြစ် ပြောင်းလဲကာ ဆိုင်အားလုံးကို တစ်ပြိုင်နက် ရှာဖွေပြီး နားလည်ထားသည်ကို ပြသပေးပါသည်။',
      th: 'มาร์เก็ตเพลสแบบหลายร้านค้าที่ผู้ซื้อบอกสิ่งที่ต้องการได้ด้วยคำพูดของตัวเอง ShopShare จะแปลงประโยคเป็นตัวกรอง ค้นหาจากทุกร้านพร้อมกัน และแสดงให้เห็นว่าระบบเข้าใจอะไร',
      ja: '買い物客が欲しいものを自分の言葉で伝えられるマルチベンダー型マーケットプレイス。ShopShare は文章をフィルターに変換し、すべてのストアを一度に検索して、理解した内容を表示します。',
    },
    cvSummary: 'Multi-vendor marketplace where shoppers search in plain language; AI turns it into filters.',
    categories: ['fullstack'],
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'pgvector', 'Prisma', 'Redis', 'Stripe'],
    ...thumb('shopshare'),
    links: {
      github: 'https://github.com/myat-thu-hein/ShopShare',
      demo: 'https://shop-share-iota.vercel.app/',
    },
  },
  {
    slug: 'smartpos',
    title: 'SmartPOS',
    summary: {
      en: 'A real-time point of sale and restaurant management system with explainable AI: demand forecasting, stock-out prediction, smart reorder suggestions and add-on recommendations.',
      my: 'ရှင်းပြနိုင်သော AI ပါဝင်သည့် Real-time POS နှင့် စားသောက်ဆိုင် စီမံခန့်ခွဲမှုစနစ် ဖြစ်ပါသည်။ ဝယ်လိုအား ခန့်မှန်းခြင်း၊ ကုန်ပစ္စည်းပြတ်လပ်မှု ကြိုတင်ခန့်မှန်းခြင်း၊ ပြန်လည်မှာယူရန် အကြံပြုချက်များနှင့် ထပ်ဆောင်းမီနူး အကြံပြုချက်များ ပါဝင်ပါသည်။',
      th: 'ระบบขายหน้าร้าน (POS) และบริหารร้านอาหารแบบเรียลไทม์พร้อม AI ที่อธิบายผลได้ ทั้งการพยากรณ์ความต้องการ การคาดการณ์สินค้าหมดสต็อก คำแนะนำการสั่งซื้อ และการแนะนำเมนูเสริม',
      ja: '説明可能な AI を備えたリアルタイムの POS・飲食店管理システム。需要予測、在庫切れ予測、スマートな発注提案、追加注文のおすすめを提供します。',
    },
    cvSummary: 'Real-time POS and restaurant system with explainable AI forecasting and reorder suggestions.',
    categories: ['fullstack'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Server-Sent Events', 'Docker'],
    ...thumb('smartpos'),
    links: {
      github: 'https://github.com/myat-thu-hein/SmartPOS',
      demo: 'https://smartpos-jade.vercel.app/',
    },
  },
]

/** Colour theme per category (used for accents and generated covers). */
export const projectCategories: { id: ProjectCategory; theme: 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber' }[] = [
  { id: 'fullstack', theme: 'blue' },
  { id: 'uiux', theme: 'violet' },
  { id: 'cloud', theme: 'cyan' },
  { id: 'it', theme: 'emerald' },
  { id: 'academic', theme: 'amber' },
]

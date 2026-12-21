/* ==================================================================
   PROJECTS
   Shown as cards in the "Selected Projects" section, in this order
   (the same order as the CV). Taglines, "what I built" highlights and
   technologies come from the CV (public/cv/Myat-Thu-Hein-Resume-FullStack.pdf).

   Fields
     title, tagline        Name and the short subtitle used on the CV
     highlights            2–3 bullet points (what you built), shown on the card
     summary               1–2 sentence description (case-study page)
     technologies          Shown as tags (the first 6 are visible, the rest behind "+N")
     links.github/demo     Each button only appears when its link is set
     thumbnail             16:10 image in /public/images/projects (640px wide);
                           thumbnailSrcSet adds a sharper 1280px version
     caseStudy (optional)  Adds a "Case study" button and a page at /projects/<slug>.
                           See ProjectCaseStudy in src/types/index.ts for the fields.
   ================================================================== */
import type { Project, ProjectCategory } from '@/types'

const thumb = (slug: string) => ({
  thumbnail: `/images/projects/${slug}-640.webp`,
  thumbnailSrcSet: `/images/projects/${slug}-640.webp 640w, /images/projects/${slug}-1280.webp 1280w`,
})

export const projects: Project[] = [
  {
    slug: 'ai-interview-coach',
    title: 'AI Interview Coach',
    summary: {
      en: 'Practise job interviews with an AI interviewer, by voice or text, and get an honest, scored feedback report with quotes from your own answers and improved example answers.',
      my: 'AI အင်တာဗျူးသူနှင့် အသံ သို့မဟုတ် စာသားဖြင့် အလုပ်အင်တာဗျူးကို လေ့ကျင့်ပြီး သင့်အဖြေများမှ ကိုးကားချက်များနှင့် ပိုမိုကောင်းမွန်သော နမူနာအဖြေများ ပါဝင်သည့် ရိုးသားသော အမှတ်ပေး Feedback Report ကို ရယူနိုင်ပါသည်။',
      th: 'ฝึกสัมภาษณ์งานกับผู้สัมภาษณ์ AI ด้วยเสียงหรือข้อความ แล้วรับรายงานผลพร้อมคะแนนอย่างตรงไปตรงมา ที่ยกคำตอบของคุณมาอ้างอิงและมีตัวอย่างคำตอบที่ดีขึ้น',
      ja: 'AI 面接官と音声またはテキストで模擬面接を行い、自分の回答の引用と改善した回答例を含む、率直なスコア付きフィードバックレポートを受け取れます。',
    },
    highlights: [
      {
        en: 'Built a mock-interview app where users answer an AI interviewer by voice or text and receive a scored feedback report that quotes their own answers and suggests improved ones',
        my: 'အသုံးပြုသူများက AI အင်တာဗျူးသူကို အသံ သို့မဟုတ် စာသားဖြင့် ဖြေဆိုပြီး ၎င်းတို့၏ အဖြေများကို ကိုးကားကာ ပိုကောင်းသော အဖြေများကို အကြံပြုသည့် အမှတ်ပေး Feedback Report ရရှိသော Mock-interview App ကို တည်ဆောက်ခဲ့သည်',
        th: 'สร้างแอปฝึกสัมภาษณ์ที่ผู้ใช้ตอบผู้สัมภาษณ์ AI ด้วยเสียงหรือข้อความ แล้วได้รับรายงานผลพร้อมคะแนนที่ยกคำตอบของตนเองและแนะนำคำตอบที่ดีกว่า',
        ja: 'ユーザーが AI 面接官に音声またはテキストで回答し、自分の回答を引用して改善案を示すスコア付きフィードバックレポートを受け取れる模擬面接アプリを構築',
      },
      {
        en: 'Added user accounts with Auth.js, stored sessions and reports in PostgreSQL through Drizzle ORM, and visualised feedback scores with Recharts',
        my: 'Auth.js ဖြင့် အသုံးပြုသူ Account များ၊ Drizzle ORM မှတစ်ဆင့် PostgreSQL တွင် Session နှင့် Report များ သိမ်းဆည်းခြင်းနှင့် Recharts ဖြင့် Feedback အမှတ်များကို ပုံဖော်ပြသခြင်းတို့ကို ထည့်သွင်းခဲ့သည်',
        th: 'เพิ่มบัญชีผู้ใช้ด้วย Auth.js จัดเก็บเซสชันและรายงานใน PostgreSQL ผ่าน Drizzle ORM และแสดงคะแนนด้วย Recharts',
        ja: 'Auth.js でユーザーアカウントを追加し、Drizzle ORM 経由でセッションとレポートを PostgreSQL に保存、Recharts でスコアを可視化',
      },
    ],
    categories: ['fullstack'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Auth.js', 'Vercel AI SDK', 'Recharts'],
    ...thumb('ai-interview-coach'),
    links: {
      github: 'https://github.com/myat-thu-hein/AI-Interview-Coach',
      demo: 'https://ai-interview-coach-zeta-ten.vercel.app/',
    },
  },
  {
    slug: 'docchat',
    title: 'DocChat',
    tagline: {
      en: 'Chat with Your Documents',
      my: 'သင့်စာရွက်စာတမ်းများနှင့် စကားပြောပါ',
      th: 'แชทกับเอกสารของคุณ',
      ja: 'ドキュメントと対話',
    },
    summary: {
      en: 'Chat with your documents and trust every answer. Upload PDFs, Word files and notes, ask questions in plain language, and get streamed AI answers that cite the exact page they came from.',
      my: 'သင့်စာရွက်စာတမ်းများနှင့် စကားပြောပြီး အဖြေတိုင်းကို ယုံကြည်စိတ်ချနိုင်စေသော Application ဖြစ်ပါသည်။ PDF၊ Word ဖိုင်များနှင့် မှတ်စုများကို Upload လုပ်ကာ ရိုးရိုးစကားဖြင့် မေးခွန်းမေးပြီး ကိုးကားထားသော စာမျက်နှာကို တိကျစွာ ဖော်ပြသည့် AI အဖြေများကို Stream ဖြင့် ရယူနိုင်ပါသည်။',
      th: 'แชทกับเอกสารของคุณและเชื่อถือได้ทุกคำตอบ อัปโหลดไฟล์ PDF, Word และโน้ต ถามคำถามด้วยภาษาธรรมดา แล้วรับคำตอบจาก AI แบบสตรีมที่อ้างอิงหน้าที่มาอย่างแม่นยำ',
      ja: 'ドキュメントと対話し、すべての回答を確かめられるアプリ。PDF・Word ファイル・ノートをアップロードして普段の言葉で質問すると、AI が出典ページを明示した回答をストリーミングで返します。',
    },
    highlights: [
      {
        en: 'Built a document Q&A app where answers are grounded in the user\'s own uploaded files',
        my: 'အသုံးပြုသူ Upload လုပ်ထားသော ဖိုင်များကိုသာ အခြေခံ၍ အဖြေပေးသည့် စာရွက်စာတမ်း Q&A App ကို တည်ဆောက်ခဲ့သည်',
        th: 'สร้างแอปถาม-ตอบจากเอกสาร ที่คำตอบอ้างอิงจากไฟล์ที่ผู้ใช้อัปโหลดเอง',
        ja: 'ユーザー自身がアップロードしたファイルに基づいて回答するドキュメント Q&A アプリを構築',
      },
      {
        en: 'Designed a RAG pipeline with a local embedding model and a cross-encoder re-ranker; deployed the frontend on Vercel and the backend on Render',
        my: 'Local Embedding Model နှင့် Cross-encoder Re-ranker ပါဝင်သော RAG Pipeline ကို ဒီဇိုင်းဆွဲခဲ့ပြီး Frontend ကို Vercel တွင်၊ Backend ကို Render တွင် Deploy လုပ်ခဲ့သည်',
        th: 'ออกแบบ RAG pipeline ด้วยโมเดล embedding ที่รันในเครื่องและ cross-encoder re-ranker และ deploy Frontend บน Vercel และ Backend บน Render',
        ja: 'ローカルの埋め込みモデルとクロスエンコーダーの再ランク付けを使う RAG パイプラインを設計し、フロントエンドを Vercel、バックエンドを Render にデプロイ',
      },
    ],
    categories: ['fullstack'],
    technologies: ['RAG', 'Local embedding model', 'Cross-encoder re-ranker', 'Claude API', 'Vercel', 'Render'],
    ...thumb('docchat'),
    links: {
      github: 'https://github.com/myat-thu-hein/docchat',
      demo: 'https://docchat-phi-nine.vercel.app/',
    },
  },
  {
    slug: 'shopshare',
    title: 'ShopShare',
    tagline: {
      en: 'AI Multi-vendor Marketplace',
      my: 'AI ဆိုင်ပေါင်းစုံ Marketplace',
      th: 'มาร์เก็ตเพลสหลายร้านค้าด้วย AI',
      ja: 'AI マルチベンダー型マーケットプレイス',
    },
    summary: {
      en: 'A multi-vendor marketplace where shoppers describe what they want in their own words. ShopShare turns the sentence into filters, searches every store at once and shows what it understood.',
      my: 'ဝယ်သူများက လိုချင်သည့်အရာကို ကိုယ်ပိုင်စကားဖြင့် ဖော်ပြနိုင်သော ဆိုင်ပေါင်းများစွာ ပါဝင်သည့် Marketplace ဖြစ်ပါသည်။ ShopShare က ထိုစာကြောင်းကို Filter များအဖြစ် ပြောင်းလဲကာ ဆိုင်အားလုံးကို တစ်ပြိုင်နက် ရှာဖွေပြီး နားလည်ထားသည်ကို ပြသပေးပါသည်။',
      th: 'มาร์เก็ตเพลสแบบหลายร้านค้าที่ผู้ซื้อบอกสิ่งที่ต้องการได้ด้วยคำพูดของตัวเอง ShopShare จะแปลงประโยคเป็นตัวกรอง ค้นหาจากทุกร้านพร้อมกัน และแสดงให้เห็นว่าระบบเข้าใจอะไร',
      ja: '買い物客が欲しいものを自分の言葉で伝えられるマルチベンダー型マーケットプレイス。ShopShare は文章をフィルターに変換し、すべてのストアを一度に検索して、理解した内容を表示します。',
    },
    highlights: [
      {
        en: 'Built a multi-vendor marketplace with a Next.js frontend and a NestJS REST API using Prisma and PostgreSQL',
        my: 'Next.js Frontend နှင့် Prisma၊ PostgreSQL ကို အသုံးပြုသော NestJS REST API ဖြင့် ဆိုင်ပေါင်းစုံ Marketplace ကို တည်ဆောက်ခဲ့သည်',
        th: 'สร้างมาร์เก็ตเพลสหลายร้านค้าด้วย Frontend Next.js และ REST API แบบ NestJS ที่ใช้ Prisma และ PostgreSQL',
        ja: 'Next.js のフロントエンドと、Prisma と PostgreSQL を使う NestJS の REST API でマルチベンダー型マーケットプレイスを構築',
      },
      {
        en: 'Implemented natural-language search that turns a shopper\'s sentence into structured filters and searches every store at once',
        my: 'ဝယ်သူ၏ စာကြောင်းကို ဖွဲ့စည်းထားသော Filter များအဖြစ် ပြောင်းလဲကာ ဆိုင်အားလုံးကို တစ်ပြိုင်နက် ရှာဖွေပေးသည့် Natural-language Search ကို ပြုလုပ်ခဲ့သည်',
        th: 'พัฒนาการค้นหาด้วยภาษาธรรมชาติที่แปลงประโยคของผู้ซื้อเป็นตัวกรองแบบมีโครงสร้าง และค้นหาจากทุกร้านพร้อมกัน',
        ja: '買い物客の文章を構造化されたフィルターに変換し、すべてのストアを一度に検索する自然言語検索を実装',
      },
      {
        en: 'Used pgvector embeddings for semantic product search, Redis for caching and Stripe for checkout and payments',
        my: 'Semantic ကုန်ပစ္စည်းရှာဖွေမှုအတွက် pgvector Embedding၊ Caching အတွက် Redis နှင့် ငွေပေးချေမှုအတွက် Stripe ကို အသုံးပြုခဲ့သည်',
        th: 'ใช้ pgvector embeddings สำหรับการค้นหาสินค้าเชิงความหมาย, Redis สำหรับแคช และ Stripe สำหรับการชำระเงิน',
        ja: 'セマンティック商品検索に pgvector の埋め込み、キャッシュに Redis、決済に Stripe を使用',
      },
    ],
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
    tagline: {
      en: 'Real-time POS & Restaurant Management',
      my: 'Real-time POS နှင့် စားသောက်ဆိုင် စီမံခန့်ခွဲမှု',
      th: 'ระบบ POS และบริหารร้านอาหารแบบเรียลไทม์',
      ja: 'リアルタイム POS・飲食店管理',
    },
    summary: {
      en: 'A real-time point of sale and restaurant management system with explainable AI: demand forecasting, stock-out prediction, smart reorder suggestions and add-on recommendations.',
      my: 'ရှင်းပြနိုင်သော AI ပါဝင်သည့် Real-time POS နှင့် စားသောက်ဆိုင် စီမံခန့်ခွဲမှုစနစ် ဖြစ်ပါသည်။ ဝယ်လိုအား ခန့်မှန်းခြင်း၊ ကုန်ပစ္စည်းပြတ်လပ်မှု ကြိုတင်ခန့်မှန်းခြင်း၊ ပြန်လည်မှာယူရန် အကြံပြုချက်များနှင့် ထပ်ဆောင်းမီနူး အကြံပြုချက်များ ပါဝင်ပါသည်။',
      th: 'ระบบขายหน้าร้าน (POS) และบริหารร้านอาหารแบบเรียลไทม์พร้อม AI ที่อธิบายผลได้ ทั้งการพยากรณ์ความต้องการ การคาดการณ์สินค้าหมดสต็อก คำแนะนำการสั่งซื้อ และการแนะนำเมนูเสริม',
      ja: '説明可能な AI を備えたリアルタイムの POS・飲食店管理システム。需要予測、在庫切れ予測、スマートな発注提案、追加注文のおすすめを提供します。',
    },
    highlights: [
      {
        en: 'Built a full-stack point-of-sale and restaurant management system with a Next.js frontend and a FastAPI + PostgreSQL backend, containerised with Docker',
        my: 'Next.js Frontend နှင့် FastAPI + PostgreSQL Backend ပါဝင်ပြီး Docker ဖြင့် Container ပြုလုပ်ထားသော Full-Stack POS နှင့် စားသောက်ဆိုင် စီမံခန့်ခွဲမှုစနစ်ကို တည်ဆောက်ခဲ့သည်',
        th: 'สร้างระบบขายหน้าร้านและบริหารร้านอาหารแบบ Full-Stack ด้วย Frontend Next.js และ Backend FastAPI + PostgreSQL ที่รันบน Docker',
        ja: 'Next.js のフロントエンドと FastAPI + PostgreSQL のバックエンドで、Docker でコンテナ化したフルスタックの POS・飲食店管理システムを構築',
      },
      {
        en: 'Pushed live order and stock updates to every open screen with Server-Sent Events, with no page refresh',
        my: 'Server-Sent Events ဖြင့် အော်ဒါနှင့် ကုန်ပစ္စည်းလက်ကျန် အပြောင်းအလဲများကို ဖွင့်ထားသော Screen အားလုံးသို့ Page Refresh မလိုဘဲ ချက်ချင်း ပေးပို့ခဲ့သည်',
        th: 'ส่งการอัปเดตออเดอร์และสต็อกแบบสดไปยังทุกหน้าจอที่เปิดอยู่ด้วย Server-Sent Events โดยไม่ต้องรีเฟรชหน้า',
        ja: 'Server-Sent Events で注文と在庫の更新を、ページを再読み込みせずに開いているすべての画面へリアルタイムに配信',
      },
      {
        en: 'Added explainable AI features: demand forecasting, stock-out prediction, smart reorder suggestions and add-on recommendations',
        my: 'ရှင်းပြနိုင်သော AI Feature များ — ဝယ်လိုအား ခန့်မှန်းခြင်း၊ ကုန်ပြတ်မှု ကြိုတင်ခန့်မှန်းခြင်း၊ ပြန်လည်မှာယူရန် အကြံပြုချက်များနှင့် ထပ်ဆောင်းမီနူး အကြံပြုချက်များကို ထည့်သွင်းခဲ့သည်',
        th: 'เพิ่มฟีเจอร์ AI ที่อธิบายผลได้ ได้แก่ การพยากรณ์ความต้องการ การคาดการณ์สินค้าหมด คำแนะนำการสั่งซื้อ และการแนะนำเมนูเสริม',
        ja: '説明可能な AI 機能（需要予測、在庫切れ予測、スマートな発注提案、追加注文のおすすめ）を実装',
      },
    ],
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
  { id: 'academic', theme: 'amber' },
]

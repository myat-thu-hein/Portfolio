/* ==================================================================
   PROFESSIONAL STRENGTHS (soft skills) — shown in the About section.
   Icons: puzzle | brain | shuffle | users | message | book | scan | telescope
   ================================================================== */
import type { Strength } from '@/types'

export const strengths: Strength[] = [
  {
    id: 'problem-solving',
    icon: 'puzzle',
    title: { en: 'Problem-solving', my: 'ပြဿနာဖြေရှင်းနိုင်စွမ်း', th: 'การแก้ปัญหา', ja: '問題解決力' },
    description: {
      en: 'I break complex problems into smaller, manageable parts and work through them methodically until I reach a practical solution.',
      my: 'ရှုပ်ထွေးသော ပြဿနာများကို စီမံနိုင်သော အစိတ်အပိုင်းငယ်များအဖြစ် ခွဲခြမ်းပြီး လက်တွေ့ကျသော ဖြေရှင်းချက် ရရှိသည်အထိ စနစ်တကျ ဆောင်ရွက်ပါသည်။',
      th: 'แยกปัญหาที่ซับซ้อนออกเป็นส่วนย่อยที่จัดการได้ และแก้ไขอย่างเป็นระบบจนได้ทางออกที่ใช้งานได้จริง',
      ja: '複雑な問題を扱いやすい小さな単位に分解し、実用的な解決策にたどり着くまで筋道立てて取り組みます。',
    },
  },
  {
    id: 'analytical-thinking',
    icon: 'brain',
    title: { en: 'Analytical thinking', my: 'ခွဲခြမ်းစိတ်ဖြာ တွေးခေါ်နိုင်စွမ်း', th: 'การคิดเชิงวิเคราะห์', ja: '分析的思考' },
    description: {
      en: 'I examine requirements, data and error messages carefully to understand the root cause before choosing an approach.',
      my: 'ချဉ်းကပ်ပုံကို မရွေးချယ်မီ လိုအပ်ချက်များ၊ ဒေတာများနှင့် Error Message များကို သေချာစွာ စစ်ဆေးပြီး ပြဿနာ၏ အရင်းအမြစ်ကို နားလည်အောင် လုပ်ဆောင်ပါသည်။',
      th: 'พิจารณาความต้องการ ข้อมูล และข้อความแสดงข้อผิดพลาดอย่างละเอียด เพื่อเข้าใจต้นเหตุของปัญหาก่อนเลือกแนวทางแก้ไข',
      ja: '要件やデータ、エラーメッセージを丁寧に確認し、根本原因を理解してから取り組み方を決めます。',
    },
  },
  {
    id: 'adaptability',
    icon: 'shuffle',
    title: { en: 'Adaptability', my: 'လိုက်လျောညီထွေ ပြောင်းလဲနိုင်စွမ်း', th: 'ความสามารถในการปรับตัว', ja: '適応力' },
    description: {
      en: "I'm comfortable moving between development, design and IT support tasks, and picking up new tools when a project requires them.",
      my: 'Development၊ Design နှင့် IT Support လုပ်ငန်းများကြား အလွယ်တကူ ကူးပြောင်းလုပ်ဆောင်နိုင်ပြီး Project အတွက် လိုအပ်သော Tool အသစ်များကိုလည်း လေ့လာအသုံးပြုနိုင်ပါသည်။',
      th: 'ปรับตัวได้ดีเมื่อต้องสลับระหว่างงานพัฒนา งานออกแบบ และงานไอทีซัพพอร์ต และพร้อมเรียนรู้เครื่องมือใหม่เมื่องานต้องการ',
      ja: '開発・デザイン・ITサポートの業務を柔軟に行き来し、プロジェクトに必要な新しいツールも積極的に習得します。',
    },
  },
  {
    id: 'team-collaboration',
    icon: 'users',
    title: { en: 'Team collaboration', my: 'အဖွဲ့လိုက် ပူးပေါင်းဆောင်ရွက်နိုင်စွမ်း', th: 'การทำงานเป็นทีม', ja: 'チームワーク' },
    description: {
      en: 'I value clear coordination, shared responsibility and respectful feedback when working with classmates and teammates.',
      my: 'အတန်းဖော်များ၊ အဖွဲ့ဝင်များနှင့် အလုပ်လုပ်ရာတွင် ရှင်းလင်းသော ညှိနှိုင်းဆောင်ရွက်မှု၊ မျှဝေတာဝန်ယူမှုနှင့် လေးစားမှုရှိသော အကြံပြုချက်များကို တန်ဖိုးထားပါသည်။',
      th: 'ให้ความสำคัญกับการประสานงานที่ชัดเจน การรับผิดชอบร่วมกัน และการให้ข้อเสนอแนะอย่างให้เกียรติเมื่อทำงานร่วมกับเพื่อนร่วมทีม',
      ja: 'クラスメートやチームメンバーと協働する際は、明確な連携、責任の共有、そして相手を尊重したフィードバックを大切にしています。',
    },
  },
  {
    id: 'communication',
    icon: 'message',
    title: { en: 'Communication', my: 'ဆက်သွယ်ပြောဆိုနိုင်စွမ်း', th: 'การสื่อสาร', ja: 'コミュニケーション力' },
    description: {
      en: 'I aim to explain technical ideas clearly to both technical and non-technical audiences, in writing and in conversation.',
      my: 'နည်းပညာဆိုင်ရာ အယူအဆများကို နည်းပညာနောက်ခံ ရှိသူ၊ မရှိသူ နှစ်ဦးစလုံးထံ စာဖြင့်ရော စကားဖြင့်ပါ ရှင်းလင်းစွာ ရှင်းပြနိုင်ရန် ကြိုးစားပါသည်။',
      th: 'มุ่งอธิบายแนวคิดทางเทคนิคให้ชัดเจน ทั้งกับผู้ที่มีและไม่มีพื้นฐานด้านเทคนิค ทั้งในรูปแบบการเขียนและการพูดคุย',
      ja: '技術的な内容を、技術者にもそうでない方にも、文章と会話の両方でわかりやすく伝えることを心がけています。',
    },
  },
  {
    id: 'continuous-learning',
    icon: 'book',
    title: { en: 'Continuous learning', my: 'စဉ်ဆက်မပြတ် သင်ယူခြင်း', th: 'การเรียนรู้อย่างต่อเนื่อง', ja: '継続的な学習' },
    description: {
      en: 'I keep building my knowledge through coursework, official documentation and hands-on practice.',
      my: 'သင်ခန်းစာများ၊ တရားဝင် Documentation များနှင့် လက်တွေ့လေ့ကျင့်မှုများမှတစ်ဆင့် အသိပညာကို အဆက်မပြတ် တိုးပွားအောင် လုပ်ဆောင်ပါသည်။',
      th: 'พัฒนาความรู้อย่างสม่ำเสมอผ่านการเรียนในหลักสูตร เอกสารทางการ และการลงมือปฏิบัติจริง',
      ja: '授業、公式ドキュメント、そして実践を通じて、継続的に知識を深めています。',
    },
  },
  {
    id: 'attention-to-detail',
    icon: 'scan',
    title: { en: 'Attention to detail', my: 'အသေးစိတ်ကို ဂရုစိုက်ခြင်း', th: 'ความใส่ใจในรายละเอียด', ja: '細部への注意力' },
    description: {
      en: 'I review my work carefully — from code quality and interface spacing to configuration settings.',
      my: 'Code အရည်အသွေး၊ Interface ၏ အကွာအဝေးများမှသည် Configuration Setting များအထိ မိမိ၏ လုပ်ငန်းများကို သေချာစွာ ပြန်လည်စစ်ဆေးပါသည်။',
      th: 'ตรวจสอบงานอย่างรอบคอบ ตั้งแต่คุณภาพของโค้ด ระยะห่างในหน้าจอ ไปจนถึงการตั้งค่าระบบ',
      ja: 'コードの品質やUIの余白から設定内容まで、自分の成果物を丁寧に見直します。',
    },
  },
  {
    id: 'technical-curiosity',
    icon: 'telescope',
    title: { en: 'Technical curiosity', my: 'နည်းပညာကို စူးစမ်းလိုစိတ်', th: 'ความใฝ่รู้ทางเทคนิค', ja: '技術への好奇心' },
    description: {
      en: 'I enjoy understanding how systems work beneath the surface — from APIs and databases to networks and cloud services.',
      my: 'API နှင့် Database များမှသည် Network နှင့် Cloud ဝန်ဆောင်မှုများအထိ စနစ်များ နောက်ကွယ်တွင် မည်သို့ အလုပ်လုပ်သည်ကို နားလည်ရခြင်းကို နှစ်သက်ပါသည်။',
      th: 'สนุกกับการทำความเข้าใจการทำงานเบื้องหลังของระบบ ตั้งแต่ API และฐานข้อมูล ไปจนถึงเครือข่ายและบริการคลาวด์',
      ja: 'APIやデータベースからネットワーク、クラウドサービスまで、システムが内部でどう動いているのかを理解することに楽しさを感じます。',
    },
  },
]

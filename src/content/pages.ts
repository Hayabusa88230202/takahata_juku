export type PageContent = {
  title: string;
  description: string;
  body: string[];
};

export const pageContent: Record<string, PageContent> = {
  courses: {
    title: 'コース・料金',
    description: '山形県高畠町の少人数進学塾。通常授業・講習・選抜講座の違いを比較しやすく掲載。',
    body: ['学年・到達目標・学習状況に合わせて、単科/2科や講習の組み合わせを選択できます。']
  },
  schedule: {
    title: '時間割',
    description: '平日オンラインと土日対面を軸にした、山形・高畠向けの通いやすい時間割。',
    body: ['通常月と2月・9月の対面強化月の違いを、学年別にわかりやすく掲載しています。']
  },
  seasonal: {
    title: '講習案内',
    description: 'GW・春夏・冬・新高1準備まで、外部生も受講可能な講習を案内。',
    body: ['標準・完成・選抜の違いがわかるよう、目的別に講座を整理しています。']
  },
  about: {
    title: '理念・塾長紹介・講師紹介',
    description: '地方教育格差への問題意識と、東大生少人数指導の理念を伝えるページ。',
    body: ['高畠町から進路の選択肢を広げるための背景と、指導方針を掲載しています。']
  },
  classroom: {
    title: '教室紹介',
    description: '少人数で落ち着いて学べる教室環境と、通いやすさを紹介。',
    body: ['写真は後から差し替え可能なギャラリー構成で管理しています。']
  },
  faq: {
    title: 'FAQ',
    description: '入塾前の不安を解消する、よくある質問をまとめたページ。',
    body: ['途中入塾、講習のみ受講、先取り学習、対面/オンライン運用などを掲載しています。']
  },
  contact: {
    title: 'お問い合わせ',
    description: 'LINE・フォーム・Googleマップの3導線で気軽に相談できる案内ページ。',
    body: ['返信目安や無理な勧誘をしない方針も明記しています。']
  }
};

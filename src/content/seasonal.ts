export const seasonalIntro = {
  title: '講習案内',
  description:
    '外部生も受講できる講習プログラムです。標準・完成・選抜の目的を明確に分け、短期間でも成果につながる設計で実施します。'
} as const;

export const seasonalPrograms = [
  {
    name: 'GW英数スタートダッシュ講座',
    category: '標準',
    audience: '中1〜中3・外部生可',
    positioning: '1学期前半の理解を固め、英数の土台を整える講座。'
  },
  {
    name: '冬の英数総整理講座',
    category: '完成',
    audience: '中1〜中3・外部生可',
    positioning: '2学期までの英数を総整理し、次学期へつなげる講座。'
  },
  {
    name: '春・夏 学年総完成10日講座',
    category: '完成',
    audience: '中1〜中3・外部生可',
    positioning: '主要単元を短期間で総復習し、苦手を可視化する講座。'
  },
  {
    name: '春・夏 学年総完成15日講座',
    category: '完成',
    audience: '中1〜中3・外部生可',
    positioning: '10日講座に加えて発展演習まで扱い、得点力まで引き上げる講座。'
  },
  {
    name: '中3選抜 新高1準備講座',
    category: '選抜',
    audience: '中3（選抜）',
    positioning: '高校内容を先行して扱い、入学後の学習ギャップを縮める講座。'
  }
] as const;

export const seasonalComparison = {
  tenDays: '10日講座: 基礎〜標準範囲の抜け漏れを短期間で補強。',
  fifteenDays: '15日講座: 10日内容に発展演習を追加し、深度と応用力まで到達。',
  selectionRule: '中3選抜講座は、学習意欲・基礎定着度・面談内容を踏まえて受講可否を判断します。'
} as const;

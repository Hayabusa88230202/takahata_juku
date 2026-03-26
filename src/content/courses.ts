export const tuitionTable = [
  { plan: '単科プラン', subjects: '英語 または 数学', target: '中1〜中3', monthlyFee: '月額 18,000円〜', bestFor: 'まず1科目を立て直したい生徒' },
  { plan: '2科プラン', subjects: '英語 + 数学', target: '中1〜中3', monthlyFee: '月額 29,000円〜', bestFor: '内申・受験の両方を見据えて進めたい生徒' }
] as const;

export const coursePrograms = [
  {
    title: '通常授業',
    period: '通年',
    target: '中1〜中3',
    purpose: '学校授業を復習化する先取り運用を習慣化',
    type: '標準'
  },
  {
    title: '2月・9月 対面強化月',
    period: '年2回',
    target: '全学年',
    purpose: '学年替わり・受験前の理解不足を対面で集中的に補強',
    type: '完成'
  },
  {
    title: 'GW講座',
    period: 'ゴールデンウィーク',
    target: '中1〜中3',
    purpose: '英数のつまずきを早期に解消し、1学期の土台を固める',
    type: '標準'
  },
  {
    title: '冬休み集中講習',
    period: '12月〜1月',
    target: '中1〜中3',
    purpose: '既習範囲の総整理と弱点の再構築',
    type: '完成'
  },
  {
    title: '春・夏 学年総完成講座',
    period: '長期休暇',
    target: '中1〜中3',
    purpose: '10日/15日で学年内容の総仕上げを行う',
    type: '完成'
  },
  {
    title: '中3選抜 新高1準備講座',
    period: '中3後半〜高校入学前',
    target: '中3（選抜）',
    purpose: '高校内容を見据えた先取りで進学後の失速を防ぐ',
    type: '選抜'
  }
] as const;


export const programHighlights = [
  {
    title: '通常授業',
    description: '学校進度を先取りし、授業を復習化する学習運用。',
    badge: '標準'
  },
  {
    title: '2月・9月 対面強化月',
    description: '平日も対面で理解の抜けを集中的に補強。',
    badge: '完成'
  },
  {
    title: '長期休暇講習',
    description: '春・夏・冬に総整理と発展演習を実施。',
    badge: '講習'
  }
] as const;

export const ctaCopy = {
  heading: 'コース選択に迷ったら、無料相談へ',
  description: '学年・現在の学習状況・目標進路から、単科/2科や講習の最適な組み合わせをご案内します。',
  freeConsultationLabel: '無料相談する',
  lineLabel: 'LINEで相談する',
  formLabel: 'フォームで問い合わせる',
  mapLabel: 'Googleマップで見る'
} as const;

export const scheduleSummary = {
  title: '通常月は「平日オンライン + 土日対面」。2月・9月は平日も対面で強化します。',
  description:
    '学習の継続性と理解の深さを両立するため、通常月と対面強化月で運用を最適化しています。学校帰りにそのまま来て自習でき、必要に応じて軽食・弁当の持参も可能です。'
} as const;

export const weeklySchedule = [
  {
    grade: '中1・中2',
    weekdayOnline: '火・木 19:30-21:00',
    weekendInPerson: '土 19:30-21:00',
    notes: '基礎定着と先取りをバランスよく進行'
  },
  {
    grade: '中3',
    weekdayOnline: '水・金 19:30-21:00',
    weekendInPerson: '日 19:30-21:00',
    notes: '受験対策を見据えた発展演習を実施'
  }
] as const;

export const intensiveMonthNote =
  '2月・9月の対面強化月は、平日オンライン枠（19:30-21:00）も同時間帯で対面授業へ切り替え、理解の抜けを短期間で補強します。';

export const studySupportNotes = [
  '授業前は学校帰りにそのまま来塾して自習できます。',
  '必要に応じて軽食・弁当の持参が可能です。',
  '学習計画に沿って、講師が自習中の質問にも対応します。'
] as const;

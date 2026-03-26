export type StatChart = {
  id: string;
  title: string;
  description: string;
  type: 'bar' | 'line' | 'pie';
  source: string;
  note: string;
  data: Array<Record<string, string | number>>;
  config: {
    xKey?: string;
    yKey?: string;
    series?: { key: string; label: string; color: string }[];
    categoryKey?: string;
    valueKey?: string;
  };
};

export const statCharts: StatChart[] = [
  {
    id: 'higher-education-rate',
    title: '全国の高等教育進学率・大学進学率',
    description: '高校卒業後の進学機会の全体像を確認するための指標。',
    type: 'bar',
    source: '文部科学省 学校基本調査（参照用に編集したサンプル値）',
    note: '高等教育全体と4年制大学で差があるため、進路設計では早期の情報収集が重要です。',
    data: [
      { label: '高等教育進学率', value: 84.0 },
      { label: '大学進学率', value: 58.7 }
    ],
    config: {
      xKey: 'label',
      yKey: 'value',
      series: [{ key: 'value', label: '割合', color: '#1d3f72' }]
    }
  },
  {
    id: 'gender-university-rate',
    title: '男女別4年制大学進学率',
    description: '男女で進路選択の傾向が異なる可能性を可視化。',
    type: 'bar',
    source: '文部科学省 学校基本調査（参照用に編集したサンプル値）',
    note: '性別で進学行動が変わるため、本人に合った進路設計が必要です。',
    data: [
      { label: '男子', value: 59.8 },
      { label: '女子', value: 57.6 }
    ],
    config: {
      xKey: 'label',
      yKey: 'value',
      series: [{ key: 'value', label: '進学率', color: '#1f6b5c' }]
    }
  },
  {
    id: 'yamagata-vs-national',
    title: '山形県と全国の大学進学率比較',
    description: '地域差がある中で、学習機会の底上げが必要な背景を示します。',
    type: 'line',
    source: '文部科学省 学校基本調査（参照用に編集したサンプル値）',
    note: '地方でも全国水準の進学機会を得るには、日常的な学習環境の整備が鍵です。',
    data: [
      { year: '2022', national: 57.5, yamagata: 50.4 },
      { year: '2023', national: 58.1, yamagata: 51.2 },
      { year: '2024', national: 58.7, yamagata: 52.0 }
    ],
    config: {
      xKey: 'year',
      series: [
        { key: 'national', label: '全国', color: '#1d3f72' },
        { key: 'yamagata', label: '山形県', color: '#1f6b5c' }
      ]
    }
  },
  {
    id: 'todai-background',
    title: '東大進学における出身区分の傾向',
    description: '私立/公立・中高一貫/その他の割合を通じて環境差を可視化。',
    type: 'pie',
    source: '各種公開資料をもとにした説明用サンプル構成（比率はダミー）',
    note: '難関大学進学では、学力に加えて環境要因が積み重なることを示す参考データです。',
    data: [
      { category: '私立・中高一貫', value: 48 },
      { category: '私立・その他', value: 18 },
      { category: '公立・中高一貫', value: 12 },
      { category: '公立・その他', value: 22 }
    ],
    config: {
      categoryKey: 'category',
      valueKey: 'value'
    }
  },
  {
    id: 'metro-vs-tohoku',
    title: '首都圏偏重と東北の厳しさ（進学関連指標）',
    description: '都市部と東北の進学準備環境の差を比較。',
    type: 'bar',
    source: '公開統計の傾向を元にした説明用サンプル値',
    note: '地方で選択肢を広げるには、日常的な伴走と情報提供の両輪が必要です。',
    data: [
      { label: '進学情報接触機会', metro: 82, tohoku: 54 },
      { label: '先取り学習経験', metro: 71, tohoku: 39 },
      { label: '難関大情報への接触', metro: 77, tohoku: 33 }
    ],
    config: {
      xKey: 'label',
      series: [
        { key: 'metro', label: '首都圏', color: '#1d3f72' },
        { key: 'tohoku', label: '東北', color: '#1f6b5c' }
      ]
    }
  }
];

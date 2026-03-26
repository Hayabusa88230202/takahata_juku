export const classroomIntro = {
  title: '教室紹介',
  description:
    '少人数で落ち着いて学べる環境を整えています。授業前自習、学校帰りの来塾、送迎での通塾にも配慮した運用です。'
} as const;

export const classroomGallery = [
  { key: 'exterior', label: '外観写真（差し替え予定）', path: '/images/classroom-exterior-placeholder.jpg' },
  { key: 'classroom', label: '教室内観（差し替え予定）', path: '/images/classroom-interior-placeholder.jpg' },
  { key: 'study-space', label: '自習スペース（差し替え予定）', path: '/images/classroom-study-placeholder.jpg' }
] as const;

export const classroomPoints = [
  '少人数で集中しやすい落ち着いた学習空間',
  '授業前に自習できる運用',
  '学校帰りに通いやすい導線',
  '駐車場があり、送迎にも対応しやすい'
] as const;

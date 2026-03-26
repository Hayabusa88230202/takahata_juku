export const SITE_URL = 'https://example.com';

export const siteConfig = {
  schoolName: '東大式進学塾 高畠まなび舎',
  subCopy: '高畠町で、学ぶ力と進学力を伸ばす少人数指導塾',
  seo: {
    defaultTitle: '東大式進学塾 高畠まなび舎 | 山形県高畠町の学習塾',
    description:
      '山形県東置賜郡高畠町の学習塾「高畠まなび舎」公式サイト。小中高を対象に、少人数で学習習慣と進学力を育てます。',
    defaultOgImage: '/og/default-og.svg'
  },
  address: '〒992-0351 山形県東置賜郡高畠町大字高畠703-16',
  contactLinks: {
    lineUrl: 'https://example.com/line',
    contactFormUrl: 'https://example.com/form',
    googleMapUrl: 'https://maps.google.com/?q=992-0351+山形県東置賜郡高畠町大字高畠703-16',
    googleMapEmbedUrl: 'https://www.google.com/maps?q=992-0351+山形県東置賜郡高畠町大字高畠703-16&output=embed'
  }
} as const;

export const navItems = [
  { href: '/', label: 'トップ' },
  { href: '/courses', label: 'コース・料金' },
  { href: '/schedule', label: '時間割' },
  { href: '/seasonal', label: '講習案内' },
  { href: '/about', label: '理念・講師紹介' },
  { href: '/classroom', label: '教室紹介' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'お問い合わせ' }
] as const;

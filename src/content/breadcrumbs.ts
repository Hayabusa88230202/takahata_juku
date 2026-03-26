import { BreadcrumbItem } from '@/components/seo/BreadcrumbNav';

export const baseBreadcrumbs: BreadcrumbItem[] = [{ name: 'トップ', href: '/' }];

export const pageBreadcrumbs: Record<string, BreadcrumbItem[]> = {
  courses: [...baseBreadcrumbs, { name: 'コース・料金', href: '/courses' }],
  schedule: [...baseBreadcrumbs, { name: '時間割', href: '/schedule' }],
  seasonal: [...baseBreadcrumbs, { name: '講習案内', href: '/seasonal' }],
  about: [...baseBreadcrumbs, { name: '理念・塾長紹介・講師紹介', href: '/about' }],
  classroom: [...baseBreadcrumbs, { name: '教室紹介', href: '/classroom' }],
  faq: [...baseBreadcrumbs, { name: 'FAQ', href: '/faq' }],
  contact: [...baseBreadcrumbs, { name: 'お問い合わせ', href: '/contact' }]
};

import Link from 'next/link';

import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { contactContent } from '@/content/contact';
import { pageContent } from '@/content/pages';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: `${pageContent.contact.title} | 高畠町の塾へ相談`,
  description: pageContent.contact.description,
  path: '/contact'
});

const contactMethods = [
  {
    title: 'LINEで相談',
    description: '学習状況や講習相談を、まずは気軽にメッセージでご相談ください。',
    href: siteConfig.contactLinks.lineUrl,
    label: 'LINEで相談する'
  },
  {
    title: 'フォームで問い合わせ',
    description: '時間帯を気にせず送信したい方は、問い合わせフォームをご利用ください。',
    href: siteConfig.contactLinks.contactFormUrl,
    label: 'フォームへ進む'
  },
  {
    title: 'Googleマップで確認',
    description: '教室の場所や送迎導線を事前に確認したい方はこちら。',
    href: siteConfig.contactLinks.googleMapUrl,
    label: '地図を見る'
  }
] as const;

export default function ContactPage() {
  return (
    <GenericPage {...pageContent.contact} breadcrumbs={pageBreadcrumbs.contact}>
      <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
        <h2 className="text-xl font-bold text-brand-800">{contactContent.lead}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {contactMethods.map((method) => (
            <article key={method.title} className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-lg font-semibold text-slate-900">{method.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">{method.description}</p>
              <Link href={method.href} className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:underline">
                {method.label} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
        <h2 className="text-xl font-bold text-brand-800">ご案内</h2>
        <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
          <p className="rounded-lg border border-slate-200 p-4">住所: {siteConfig.address}</p>
          <p className="rounded-lg border border-slate-200 p-4">{contactContent.responseTime}</p>
          <p className="rounded-lg border border-brand-100 bg-brand-50 p-4 text-brand-800">{contactContent.noPressure}</p>
        </div>
      </section>
    </GenericPage>
  );
}

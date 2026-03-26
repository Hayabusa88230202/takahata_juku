import Link from 'next/link';

import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { classroomGallery, classroomIntro, classroomPoints } from '@/content/classroom';
import { pageContent } from '@/content/pages';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata({
  title: `${pageContent.classroom.title} | 高畠町で通いやすい教室環境`,
  description: pageContent.classroom.description,
  path: '/classroom'
});

export default function ClassroomPage() {
  return (
    <>
      <GenericPage {...pageContent.classroom} breadcrumbs={pageBreadcrumbs.classroom}>
        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">{classroomIntro.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{classroomIntro.description}</p>
        </section>

        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">教室ギャラリー（差し替え可能）</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {classroomGallery.map((item) => (
              <article key={item.key} className="rounded-2xl border border-dashed border-slate-300 p-4">
                <div className="flex h-36 items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-500">{item.path}</div>
                <p className="mt-3 text-sm font-medium text-slate-700">{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">通いやすさ・学習環境</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {classroomPoints.map((point) => (
              <li key={point} className="rounded-xl border border-slate-200 px-4 py-3 text-sm leading-7 text-slate-700">
                {point}
              </li>
            ))}
          </ul>
          <Link href={siteConfig.contactLinks.googleMapUrl} className="mt-4 inline-flex rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
            Googleマップで場所を見る
          </Link>
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

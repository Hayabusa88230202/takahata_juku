import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { pageContent } from '@/content/pages';
import { seasonalComparison, seasonalIntro, seasonalPrograms } from '@/content/seasonal';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: `${pageContent.seasonal.title} | 高畠町の講習案内`,
  description: pageContent.seasonal.description,
  path: '/seasonal'
});

export default function SeasonalPage() {
  return (
    <>
      <GenericPage {...pageContent.seasonal} breadcrumbs={pageBreadcrumbs.seasonal}>
        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">{seasonalIntro.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{seasonalIntro.description}</p>
        </section>

        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">講座一覧（外部生受講可）</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {seasonalPrograms.map((program) => (
              <article key={program.name} className="rounded-2xl border border-slate-200 p-5">
                <p className="text-xs font-semibold text-accent">{program.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{program.name}</h3>
                <p className="mt-2 text-sm text-slate-600">対象: {program.audience}</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">{program.positioning}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">10日講座 / 15日講座 / 選抜講座の違い</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
            <p className="rounded-lg border border-slate-200 p-4">{seasonalComparison.tenDays}</p>
            <p className="rounded-lg border border-slate-200 p-4">{seasonalComparison.fifteenDays}</p>
            <p className="rounded-lg border border-brand-100 bg-brand-50 p-4 text-brand-800">{seasonalComparison.selectionRule}</p>
          </div>
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

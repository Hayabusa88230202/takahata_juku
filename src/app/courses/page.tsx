import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { coursePrograms, tuitionTable } from '@/content/courses';
import { pageContent } from '@/content/pages';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: `${pageContent.courses.title} | 高畠町の少人数進学塾`,
  description: pageContent.courses.description,
  path: '/courses'
});

export default function CoursesPage() {
  return (
    <>
      <GenericPage {...pageContent.courses} breadcrumbs={pageBreadcrumbs.courses}>
        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">単科 / 2科プラン比較</h2>

          <div className="mt-4 space-y-3 md:hidden">
            {tuitionTable.map((plan) => (
              <article key={plan.plan} className="rounded-xl border border-slate-200 p-4 text-sm">
                <p className="font-semibold text-slate-900">{plan.plan}</p>
                <p className="mt-2 text-slate-700">科目: {plan.subjects}</p>
                <p className="text-slate-700">対象: {plan.target}</p>
                <p className="text-brand-700">月額目安: {plan.monthlyFee}</p>
                <p className="mt-2 text-slate-600">{plan.bestFor}</p>
              </article>
            ))}
          </div>

          <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 md:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">プラン</th>
                  <th className="px-4 py-3">科目</th>
                  <th className="px-4 py-3">対象</th>
                  <th className="px-4 py-3">月額目安</th>
                  <th className="px-4 py-3">向いている生徒</th>
                </tr>
              </thead>
              <tbody>
                {tuitionTable.map((plan) => (
                  <tr key={plan.plan} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-semibold">{plan.plan}</td>
                    <td className="px-4 py-3">{plan.subjects}</td>
                    <td className="px-4 py-3">{plan.target}</td>
                    <td className="px-4 py-3 text-brand-700">{plan.monthlyFee}</td>
                    <td className="px-4 py-3">{plan.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">通常授業・講習ラインナップ</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {coursePrograms.map((program) => (
              <article key={program.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-accent">{program.type}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{program.title}</h3>
                <dl className="mt-3 space-y-2 text-sm text-slate-600">
                  <div>
                    <dt className="inline font-medium">期間:</dt> <dd className="inline">{program.period}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium">対象:</dt> <dd className="inline">{program.target}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm leading-7 text-slate-700">{program.purpose}</p>
              </article>
            ))}
          </div>
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

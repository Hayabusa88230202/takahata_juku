import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { pageContent } from '@/content/pages';
import { intensiveMonthNote, scheduleSummary, studySupportNotes, weeklySchedule } from '@/content/schedule';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: `${pageContent.schedule.title} | 高畠町の進学塾時間割`,
  description: pageContent.schedule.description,
  path: '/schedule'
});

export default function SchedulePage() {
  return (
    <>
      <GenericPage {...pageContent.schedule} breadcrumbs={pageBreadcrumbs.schedule}>
        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">{scheduleSummary.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{scheduleSummary.description}</p>
        </section>

        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">学年別 時間割概要</h2>

          <div className="mt-4 space-y-3 md:hidden">
            {weeklySchedule.map((row) => (
              <article key={row.grade} className="rounded-xl border border-slate-200 p-4 text-sm">
                <p className="font-semibold text-slate-900">{row.grade}</p>
                <p className="mt-2 text-slate-700">平日オンライン: {row.weekdayOnline}</p>
                <p className="text-slate-700">土日対面: {row.weekendInPerson}</p>
                <p className="mt-2 text-slate-600">{row.notes}</p>
              </article>
            ))}
          </div>

          <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 md:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">学年</th>
                  <th className="px-4 py-3">平日オンライン</th>
                  <th className="px-4 py-3">土日対面</th>
                  <th className="px-4 py-3">補足</th>
                </tr>
              </thead>
              <tbody>
                {weeklySchedule.map((row) => (
                  <tr key={row.grade} className="border-t border-slate-200 align-top">
                    <td className="px-4 py-3 font-semibold">{row.grade}</td>
                    <td className="px-4 py-3">{row.weekdayOnline}</td>
                    <td className="px-4 py-3">{row.weekendInPerson}</td>
                    <td className="px-4 py-3">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">2月・9月の対面強化月</h2>
          <p className="mt-3 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm leading-7 text-brand-800">{intensiveMonthNote}</p>
        </section>

        <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">授業前自習と通塾サポート</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
            {studySupportNotes.map((note) => (
              <li key={note} className="rounded-lg border border-slate-200 px-4 py-3">
                {note}
              </li>
            ))}
          </ul>
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

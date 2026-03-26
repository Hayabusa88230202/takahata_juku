import { JsonLd } from '@/components/seo/JsonLd';
import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { faqs } from '@/content/faq';
import { pageContent } from '@/content/pages';
import { createFaqSchema, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: `${pageContent.faq.title} | 高畠町の学習塾Q&A`,
  description: pageContent.faq.description,
  path: '/faq'
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={createFaqSchema(faqs)} />
      <GenericPage {...pageContent.faq} breadcrumbs={pageBreadcrumbs.faq}>
        <section className="mx-auto mb-12 max-w-4xl space-y-3 px-4 md:px-6">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 rounded-md p-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
                <span className="font-medium text-slate-900">
                  <span className="mr-2 text-brand-700">Q{index + 1}.</span>
                  {faq.question}
                </span>
                <span className="mt-1 text-xs text-slate-500 transition-transform group-open:rotate-45" aria-hidden="true">
                  ＋
                </span>
              </summary>
              <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-7 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

import { ContactCtaPanel } from '@/components/ui/ContactCtaPanel';
import { GenericPage } from '@/components/ui/GenericPage';
import { pageBreadcrumbs } from '@/content/breadcrumbs';
import { aboutContent, aboutMission, headmasterCareer, instructorPolicy } from '@/content/about';
import { pageContent } from '@/content/pages';
import { headmasterProfile, instructorIntro } from '@/content/profiles';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: `${pageContent.about.title} | 高畠町の学習塾について`,
  description: pageContent.about.description,
  path: '/about'
});

export default function AboutPage() {
  return (
    <>
      <GenericPage {...pageContent.about} breadcrumbs={pageBreadcrumbs.about}>
        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">{aboutContent.lead}</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
            {aboutMission.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-10 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">塾長紹介</h2>
          <div className="mt-4 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold text-brand-700">{headmasterProfile.role}</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{headmasterProfile.name}</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">{headmasterProfile.bio}</p>
            </div>
            <ul className="space-y-2 text-sm leading-7 text-slate-700">
              {headmasterCareer.map((career) => (
                <li key={career} className="rounded-lg border border-slate-200 px-4 py-3">
                  {career}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto mb-12 max-w-6xl px-4 md:px-6">
          <h2 className="text-xl font-bold text-brand-800">講師紹介</h2>
          <div className="mt-4 rounded-2xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-accent">{instructorIntro.title}</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">{instructorIntro.description}</p>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
              {instructorPolicy.map((policy) => (
                <li key={policy} className="rounded-lg border border-slate-200 px-4 py-3">
                  {policy}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </GenericPage>
      <ContactCtaPanel compact />
    </>
  );
}

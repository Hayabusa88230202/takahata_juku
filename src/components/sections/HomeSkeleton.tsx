import Link from 'next/link';

import { StatsSection } from '@/components/charts/StatsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { faqs } from '@/content/faq';
import {
  accessSection,
  challengeSection,
  featureSection,
  headmasterSection,
  homeHero,
  instructorSection,
  missionSection,
  solutionSection
} from '@/content/home';
import { ctaCopy, programHighlights } from '@/content/courses';
import { headmasterProfile, instructorIntro } from '@/content/profiles';
import { weeklySchedule } from '@/content/schedule';
import { createFaqSchema } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export function HomeSkeleton() {
  return (
    <>
      <JsonLd data={createFaqSchema(faqs.slice(0, 3))} />
      <section className="bg-gradient-to-b from-brand-50 via-white to-white py-14 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.2fr_0.8fr] md:items-center md:px-6">
          <div>
            <p className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">山形県高畠町の少人数進学塾</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-brand-800 md:text-5xl">{homeHero.heading}</h1>
            <p className="mt-4 text-xl font-semibold text-slate-800 md:text-2xl">{homeHero.subCopy}</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 md:text-lg">{homeHero.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { href: '/courses', label: 'コース・料金' },
                { href: '/schedule', label: '時間割' },
                { href: '/seasonal', label: '講習案内' },
                { href: '/about', label: '理念・塾長紹介' },
                { href: '/classroom', label: '教室紹介' },
                { href: '/faq', label: 'FAQ' },
                { href: '/contact', label: 'お問い合わせ' }
              ].map((item) => (
                <Link key={item.href} href={item.href} className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-700 hover:border-brand-300 hover:text-brand-700">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={siteConfig.contactLinks.contactFormUrl} className="rounded-lg bg-brand-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-brand-800">
                {homeHero.primaryCta}
              </Link>
              <Link href="/seasonal" className="rounded-lg border border-brand-700 px-5 py-3 text-center text-sm font-semibold text-brand-700 hover:bg-brand-50">
                {homeHero.secondaryCta}
              </Link>
              <Link href={siteConfig.contactLinks.lineUrl} className="rounded-lg border border-accent px-5 py-3 text-center text-sm font-semibold text-accent hover:bg-emerald-50">
                {homeHero.tertiaryCta}
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-800">お問い合わせ導線</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link className="font-medium text-brand-700 underline-offset-2 hover:underline" href={siteConfig.contactLinks.contactFormUrl}>
                  無料相談する
                </Link>
              </li>
              <li>
                <Link className="font-medium text-brand-700 underline-offset-2 hover:underline" href={siteConfig.contactLinks.lineUrl}>
                  LINEで相談する
                </Link>
              </li>
              <li>
                <Link className="font-medium text-brand-700 underline-offset-2 hover:underline" href={siteConfig.contactLinks.googleMapUrl}>
                  Googleマップで見る
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-5 text-slate-500">学校帰りの見学や、週末の個別相談も受け付けています。</p>
          </div>
        </div>
      </section>

      <Section title="理念・使命" description={missionSection.title}>
        <div className="space-y-4 text-slate-700">
          {missionSection.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section title="なぜ地方にこの塾が必要なのか" description={challengeSection.title}>
        <div className="space-y-4 text-slate-700">
          {challengeSection.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section title="データで見る教育格差・進学課題" description="各グラフは差し替え可能なデータ構造で管理し、出典・注記を併記しています。">
        <StatsSection />
      </Section>

      <Section title={solutionSection.title} description="地方でも都市部に近い学習機会を日常に組み込むことを重視します。">
        <ul className="grid gap-3 md:grid-cols-3">
          {solutionSection.bullets.map((bullet) => (
            <li key={bullet} className="rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm font-medium leading-6 text-brand-800">
              {bullet}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={featureSection.title} description="少人数だからこそ、理解度と進路設計の両方を丁寧に支えます。">
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {featureSection.items.map((feature) => (
            <li key={feature} className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm">
              {feature}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="通常授業・講習の概要" description="詳細な募集情報は講習案内ページで更新できます。">
        <div className="grid gap-4 md:grid-cols-3">
          {programHighlights.map((program) => (
            <article key={program.title} className="rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-accent">{program.badge}</p>
              <h3 className="mt-2 text-lg font-semibold text-brand-800">{program.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{program.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="時間割の概要" description="トップでは概要のみ掲載し、詳細は時間割ページでご確認いただけます。">
        <div className="grid gap-3 md:grid-cols-2">
          {weeklySchedule.map((item) => (
            <article key={item.grade} className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-base font-semibold text-brand-700">{item.grade}</h3>
              <p className="mt-2 text-sm text-slate-600">平日オンライン: {item.weekdayOnline}</p>
              <p className="mt-1 text-sm text-slate-600">土日対面: {item.weekendInPerson}</p>
            </article>
          ))}
        </div>
        <Link href="/schedule" className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:underline">
          時間割の詳細を見る →
        </Link>
      </Section>

      <Section title="塾長紹介" description={headmasterSection.title}>
        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-brand-700">{headmasterProfile.role}</p>
            <p className="mt-2 text-lg font-bold text-slate-900">{headmasterProfile.name}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{headmasterProfile.bio}</p>
          </article>
          <div className="space-y-4 text-slate-700">
            {headmasterSection.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section title="講師紹介" description={instructorSection.title}>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-accent">{instructorIntro.title}</p>
          <p className="mt-2 text-sm leading-7 text-slate-700">{instructorIntro.description}</p>
          <div className="mt-4 space-y-3 text-slate-700">
            {instructorSection.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section title="FAQ抜粋" description="入塾前に多い質問を抜粋しています。">
        <div className="space-y-3">
          {faqs.slice(0, 3).map((faq) => (
            <details key={faq.question} className="rounded-lg border border-slate-200 p-4">
              <summary className="cursor-pointer font-medium text-slate-800">{faq.question}</summary>
              <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
        <Link href="/faq" className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:underline">
          FAQをもっと見る →
        </Link>
      </Section>

      <Section title="CTA" description={ctaCopy.description}>
        <div className="rounded-2xl bg-brand-800 p-6 text-white md:p-8">
          <h3 className="text-xl font-bold">{ctaCopy.heading}</h3>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Link href={siteConfig.contactLinks.contactFormUrl} className="rounded-lg bg-white px-4 py-3 text-center text-sm font-semibold text-brand-800 hover:bg-slate-100">
              {ctaCopy.freeConsultationLabel}
            </Link>
            <Link href={siteConfig.contactLinks.lineUrl} className="rounded-lg border border-white/70 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/10">
              {ctaCopy.lineLabel}
            </Link>
            <Link href={siteConfig.contactLinks.contactFormUrl} className="rounded-lg border border-white/70 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/10">
              {ctaCopy.formLabel}
            </Link>
            <Link href={siteConfig.contactLinks.googleMapUrl} className="rounded-lg border border-white/70 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/10">
              {ctaCopy.mapLabel}
            </Link>
          </div>
        </div>
      </Section>

      <Section title="アクセス・Googleマップ導線" description={accessSection.title}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4 text-slate-700">
            {accessSection.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-8">
                {paragraph}
              </p>
            ))}
            <p className="rounded-lg bg-slate-50 p-4 text-sm font-medium">{siteConfig.address}</p>
            <Link href={siteConfig.contactLinks.googleMapUrl} className="inline-flex rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
              Googleマップで見る
            </Link>
          </div>
          <iframe
            title="高畠まなび舎の地図"
            src={siteConfig.contactLinks.googleMapEmbedUrl}
            loading="lazy"
            className="h-72 w-full rounded-2xl border border-slate-200"
          />
        </div>
      </Section>
    </>
  );
}

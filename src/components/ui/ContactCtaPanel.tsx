import Link from 'next/link';

import { ctaCopy } from '@/content/courses';
import { siteConfig } from '@/lib/site';

type ContactCtaPanelProps = {
  compact?: boolean;
};

export function ContactCtaPanel({ compact = false }: ContactCtaPanelProps) {
  return (
    <section className={compact ? 'py-8' : 'py-12'}>
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="rounded-2xl bg-brand-800 p-6 text-white md:p-8">
          <h2 className="text-xl font-bold">{ctaCopy.heading}</h2>
          <p className="mt-2 text-sm leading-7 text-white/90">{ctaCopy.description}</p>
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
      </div>
    </section>
  );
}

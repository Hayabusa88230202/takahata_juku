import Link from 'next/link';

import { siteConfig } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-sm text-slate-600 md:px-6">
        <p className="font-semibold text-slate-800">{siteConfig.schoolName}</p>
        <p>{siteConfig.address}</p>
        <div className="flex gap-4">
          <Link href={siteConfig.contactLinks.lineUrl}>LINEで相談</Link>
          <Link href={siteConfig.contactLinks.contactFormUrl}>フォーム</Link>
          <Link href={siteConfig.contactLinks.googleMapUrl}>Googleマップ</Link>
        </div>
      </div>
    </footer>
  );
}

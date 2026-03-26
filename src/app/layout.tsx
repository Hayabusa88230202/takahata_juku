import type { Metadata } from 'next';

import './globals.css';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { createOrganizationSchema, createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.description,
  path: '/'
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <JsonLd data={createOrganizationSchema()} />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}

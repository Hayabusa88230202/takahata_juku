import type { Metadata } from 'next';

import { SITE_URL, siteConfig } from '@/lib/site';
import { BreadcrumbItem } from '@/components/seo/BreadcrumbNav';

type CreateMetadataInput = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
};

export function createPageMetadata({ title, description, path = '/', ogImage }: CreateMetadataInput): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const imageUrl = new URL(ogImage ?? siteConfig.seo.defaultOgImage, SITE_URL).toString();

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.schoolName,
      locale: 'ja_JP',
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.schoolName} OGP`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl]
    }
  };
}

export function createOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: siteConfig.schoolName,
    address: siteConfig.address,
    url: SITE_URL
  };
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.href, SITE_URL).toString()
    }))
  };
}

export function createFaqSchema(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

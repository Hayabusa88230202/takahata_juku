import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbItem } from '@/components/seo/BreadcrumbNav';
import { ContentBody } from '@/components/ui/ContentBody';
import { PageIntro } from '@/components/ui/PageIntro';
import { createBreadcrumbSchema } from '@/lib/seo';

type GenericPageProps = {
  title: string;
  description: string;
  body: string[];
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
};

export function GenericPage({ title, description, body, breadcrumbs, children }: GenericPageProps) {
  return (
    <>
      {breadcrumbs ? <JsonLd data={createBreadcrumbSchema(breadcrumbs)} /> : null}
      <PageIntro title={title} description={description} breadcrumbs={breadcrumbs} />
      <ContentBody paragraphs={body} />
      {children}
    </>
  );
}

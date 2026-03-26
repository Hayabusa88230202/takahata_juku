import { BreadcrumbItem, BreadcrumbNav } from '@/components/seo/BreadcrumbNav';

type PageIntroProps = {
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
};

export function PageIntro({ title, description, breadcrumbs }: PageIntroProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {breadcrumbs ? <BreadcrumbNav items={breadcrumbs} /> : null}
        <h1 className="text-3xl font-bold text-brand-800 md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">{description}</p>
      </div>
    </section>
  );
}

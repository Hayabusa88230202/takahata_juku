import { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-brand-800 md:text-3xl">{title}</h2>
        {description ? <p className="mt-3 max-w-3xl leading-7 text-slate-600">{description}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

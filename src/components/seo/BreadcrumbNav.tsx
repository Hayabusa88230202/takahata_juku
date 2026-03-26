import Link from 'next/link';

export type BreadcrumbItem = {
  name: string;
  href: string;
};

type BreadcrumbNavProps = {
  items: BreadcrumbItem[];
};

export function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  return (
    <nav aria-label="パンくず" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index < items.length - 1 ? (
              <Link href={item.href} className="rounded px-1 py-0.5 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-slate-700">
                {item.name}
              </span>
            )}
            {index < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

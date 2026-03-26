import { HomeSkeleton } from '@/components/sections/HomeSkeleton';
import { homeSeo } from '@/content/home';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: homeSeo.title,
  description: homeSeo.description,
  path: '/'
});

export default function HomePage() {
  return <HomeSkeleton />;
}

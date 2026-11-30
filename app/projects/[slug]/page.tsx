import { notFound } from 'next/navigation';
import Placeholder from '../../Placeholder';
import ProjectPage from '../../ProjectPage';
import { ja } from '../../content';
import { PUBLISHED } from '../../published';

export function generateStaticParams() {
  return ja.projects.filter((p) => !p.external).map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = ja.projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return PUBLISHED ? <ProjectPage c={ja} p={p} /> : <Placeholder />;
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import Menu from '@/components/Menu';
import { SIDE_QUESTS } from '@/lib/projects';

/* one template for every side quest that has pages to show: /side-quests/david-carson */
const find = (slug) => SIDE_QUESTS.find((quest) => quest.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => SIDE_QUESTS.filter((quest) => quest.slug).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${find(slug)?.title ?? 'Side quest'} — Aaheli` };
}

export default async function SideQuest({ params }) {
  const { slug } = await params;
  const quest = find(slug);
  if (!quest) notFound();
  return (
    <div className="case fr side-quest">
      <Menu />
      <Link className="back back-float" href="/#archive">‹ Back</Link>
      <header className="fr-head">
        <h1 className="title">{quest.title}</h1>
      </header>
      <div className="fr-media">
        {quest.pages.map((src, i) => (
          <div key={src} className="fr-one">
            <div className="shot still image"><img src={src} alt={`${quest.title}, spread ${i + 1}`} loading={i ? 'lazy' : 'eager'} /></div>
          </div>
        ))}
      </div>
      <p className="credit">© 2026 Aaheli Banerjee</p>
    </div>
  );
}

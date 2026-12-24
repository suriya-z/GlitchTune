import { useLocation } from 'react-router-dom';
import DocPage from '../components/DocPage';
import { alternatives } from '../data/alternatives';
import NotFound from './NotFound';

/** One replacement page: a named service beside a managed AI receptionist, found by the address of the page. */
export default function Alternative({ onCtaClick }: { onCtaClick: () => void }) {
  const path = useLocation().pathname.replace(/\/+$/, '');
  const a = alternatives.find((x) => x.path === path);
  if (!a) return <NotFound />;
  const url = `https://glitchtune.com${a.path}`;
  // an article by a named author with a date: the page says who wrote it and when the prices were read
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.checked,
    author: { '@id': 'https://glitchtune.com/about#suriya' },
    publisher: { '@id': 'https://glitchtune.com/#organization' },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  };
  return (
    <DocPage
      path={a.path}
      title={a.title}
      seoTitle={a.seoTitle}
      description={a.description}
      kicker="Alternative"
      updated={a.checked}
      intro={a.intro}
      sections={a.sections}
      schema={article}
      page={{ mainEntity: { '@id': article['@id'] } }}
      related={[
        { href: '/ai-receptionist-cost', label: 'What an AI receptionist costs' },
        { href: '/compare/ai-receptionist-vs-answering-service', label: 'AI receptionist vs answering service' },
        { href: '/ai-receptionist', label: 'The managed AI receptionist service' },
        { href: '/demo', label: 'Hear the agent' },
      ]}
      cta={{
        heading: 'Test it on your own calls before you switch',
        text: `Keep ${a.name} running. We build a free test agent and it takes your after-hours or overflow calls for one week. You read every transcript, and if you decide not to go ahead you owe nothing.`,
        label: 'Get a free test agent',
      }}
      onCtaClick={onCtaClick}
    />
  );
}

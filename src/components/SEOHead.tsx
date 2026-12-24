import { useEffect } from 'react';
import { HOME_HEAD, pages } from '../data/pages';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  simpleBreadcrumb?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
  /** for the page node rendered with each route: a narrower type (AboutPage, CollectionPage) and links such as mainEntity */
  page?: { '@type'?: string } & Record<string, unknown>;
}

// Render page data with the route so the HTML and client-side navigation agree.
const encode = (node: object) => JSON.stringify(node).replace(/</g, '\\u003c');

function PageData({ title, description, canonical, page, simpleBreadcrumb }: SEOHeadProps) {
  const home = canonical === HOME_HEAD.canonical;
  const name = title.replace(/ \| Glitchtune.*$/, '');
  const path = new URL(canonical).pathname;
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    inLanguage: 'en',
    dateModified: pages.find((item) => item.path === path)?.lastmod,
    isPartOf: { '@id': 'https://glitchtune.com/#website' },
    publisher: { '@id': 'https://glitchtune.com/#organization' },
    ...(home ? { about: { '@id': 'https://glitchtune.com/#organization' }, mainEntity: { '@id': 'https://glitchtune.com/#service' } } : {}),
    ...page,
    '@id': canonical + '#webpage',
    url: canonical,
  };
  const trail = simpleBreadcrumb && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: HOME_HEAD.canonical },
      { '@type': 'ListItem', position: 2, name, item: canonical },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: encode(webPage) }} />
      {trail && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: encode(trail) }} />}
    </>
  );
}

/**
 * During the build's server render there is no document: the page's head is collected here instead, and
 * scripts/prerender.js writes it into that page's HTML. One source for the head, in the browser and in the build.
 */
export const serverHead: { current: SEOHeadProps | null } = { current: null };

export default function SEOHead(props: SEOHeadProps) {
  if (typeof document === 'undefined') serverHead.current = props;

  const { title, description, canonical, ogTitle, ogDescription, ogType = 'website', ogImage = 'https://glitchtune.com/og.png' } = props;

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1');

    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setMeta('description', description);
    setLink('canonical', canonical);
    setMeta('og:title', ogTitle || title, 'property');
    setMeta('og:description', ogDescription || description, 'property');
    setMeta('og:type', ogType, 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('og:image', ogImage, 'property');

    return () => {
      document.title = HOME_HEAD.title;
      setMeta('description', HOME_HEAD.description);
      setLink('canonical', HOME_HEAD.canonical);
      setMeta('og:title', HOME_HEAD.title, 'property');
      setMeta('og:description', HOME_HEAD.description, 'property');
      setMeta('og:type', 'website', 'property');
      setMeta('og:url', HOME_HEAD.canonical, 'property');
      setMeta('og:image', 'https://glitchtune.com/og.png', 'property');
    };
  }, [title, description, canonical, ogTitle, ogDescription, ogType, ogImage]);

  return <PageData {...props} />;
}

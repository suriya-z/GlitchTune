import { useEffect } from 'react';
import { HOME_HEAD } from '../data/pages';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
  /** for the page node scripts/prerender.js writes: a narrower type (AboutPage, CollectionPage) and links such as mainEntity */
  page?: { '@type'?: string } & Record<string, unknown>;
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

  return null;
}

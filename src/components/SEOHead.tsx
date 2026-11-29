import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
}

export default function SEOHead({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogType = 'website',
  ogImage = 'https://glitchtune.com/og.png',
}: SEOHeadProps) {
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
    setMeta('og:site_name', 'Glitchtune', 'property');
    setMeta('og:image', ogImage, 'property');
    setMeta('og:image:width', '1200', 'property');
    setMeta('og:image:height', '630', 'property');
    setMeta('author', 'Glitchtune');
    setMeta('publisher', 'Glitchtune');

    return () => {
      document.title = 'Done-for-You AI Voice Agents, from $297 a Month | Glitchtune';
      setMeta('description', 'Done-for-you AI voice agents that answer, book and follow up on every business call. From $297 a month, and you test a free agent on real calls first.');
      setLink('canonical', 'https://glitchtune.com/');
      setMeta('og:title', 'Done-for-You AI Voice Agents, from $297 a Month | Glitchtune', 'property');
      setMeta('og:description', 'Done-for-you AI voice agents that answer, book and follow up on every business call. From $297 a month, and you test a free agent on real calls first.', 'property');
      setMeta('og:url', 'https://glitchtune.com/', 'property');
    };
  }, [title, description, canonical, ogTitle, ogDescription, ogType, ogImage]);

  return null;
}

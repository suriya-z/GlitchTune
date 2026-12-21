import { useLocation } from 'react-router-dom';
import BlogArticle from '../components/BlogArticle';
import { blogPosts } from '../content/blog';
import NotFound from './NotFound';

/** One blog post drawn from its data, found by the address of the page. */
export default function BlogPostPage({ onCtaClick }: { onCtaClick: () => void }) {
  const slug = useLocation().pathname.replace(/\/+$/, '').replace(/^\/blog\//, '');
  const post = blogPosts.find((x) => x.slug === slug);
  if (!post) return <NotFound />;
  return <BlogArticle post={post} onCtaClick={onCtaClick} />;
}

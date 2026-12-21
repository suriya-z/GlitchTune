// A blog post as data. Each post is written and reviewed as markdown, then turned into one of these by
// scripts/blog-from-md.mjs, so the page shows exactly the text that passed review. Text in a block may hold
// [label](href) links, **bold**, *italics* and `code`.
export type Block =
  | { t: 'p' | 'h3' | 'quote'; x: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'img'; src: string; alt: string; caption?: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD, set only when the facts or advice changed */
  modified?: string;
  /** the small label over the title */
  kicker: string;
  heroAlt: string;
  tags: string[];
  /** the paragraphs before the first heading */
  intro: Block[];
  takeaways: string[];
  sections: { id: string; h: string; blocks: Block[] }[];
};

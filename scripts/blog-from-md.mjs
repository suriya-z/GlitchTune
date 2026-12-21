// Turns a reviewed blog draft (markdown with frontmatter) into the data module the site renders:
//   node scripts/blog-from-md.mjs blog-drafts/<slug>/<slug>.md
// writes src/content/blog/<slug>.ts. It reads a small, fixed subset of markdown: "## " and "### " headings,
// paragraphs, "- " and "1. " lists, pipe tables, "> " quotes, images on their own line and HTML comments
// (dropped). Anything else fails loudly, so nothing in a draft is silently lost.
import { readFileSync, writeFileSync } from 'fs';
import { basename, dirname, join } from 'path';
import { fileURLToPath } from 'url';

const src = process.argv[2];
if (!src) throw new Error('usage: node scripts/blog-from-md.mjs <draft.md>');
const raw = readFileSync(src, 'utf-8').replace(/\r\n/g, '\n');
const fm = /^---\n([\s\S]*?)\n---\n/.exec(raw);
if (!fm) throw new Error('no frontmatter');

const meta = {};
for (const line of fm[1].split('\n')) {
  const m = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
  if (!m) continue;
  const v = m[2].trim();
  meta[m[1]] = v.startsWith('[') ? JSON.parse(v) : v.replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"');
}
for (const key of ['title', 'description', 'date', 'og_image_alt']) if (!meta[key]) throw new Error(`frontmatter needs ${key}`);

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const cells = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));

// drafts link to the site's own pages by full address, which the review tooling can check; the site links to itself by path
const lines = raw
  .slice(fm[0].length)
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\]\(https:\/\/glitchtune\.com(\/[^)\s]*)\)/g, ']($1)')
  .split('\n');
const intro = [];
const sections = [];
let takeaways = [];
let into = intro;
let i = 0;
const blank = (l) => l === undefined || l.trim() === '';
const starts = (l) => /^(#{1,6} |[-*] |\d+\. |\||>|!\[)/.test(l);

while (i < lines.length) {
  const line = lines[i];
  if (blank(line)) {
    i++;
  } else if (/^# /.test(line)) {
    i++; // the title: the page takes it from the frontmatter
  } else if (/^## /.test(line)) {
    const h = line.slice(3).trim();
    into = [];
    sections.push({ id: slugify(h), h, blocks: into });
    i++;
  } else if (/^### /.test(line)) {
    into.push({ t: 'h3', x: line.slice(4).trim() });
    i++;
  } else if (/^#{4,} /.test(line)) {
    throw new Error(`line ${i + 1}: headings stop at ###`);
  } else if (/^>/.test(line)) {
    const body = [];
    while (i < lines.length && /^>/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
    if (/^\*\*Key Takeaways\*\*/i.test(body[0])) {
      takeaways = body.filter((l) => /^[-*] /.test(l)).map((l) => l.slice(2).trim());
      if (!takeaways.length) throw new Error('the Key Takeaways box has no list items');
    } else into.push({ t: 'quote', x: body.join(' ').trim() });
  } else if (/^\|/.test(line)) {
    const rows = [];
    while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++]));
    if (rows.length < 3 || !rows[1].every((c) => /^:?-+:?$/.test(c))) throw new Error(`line ${i}: a table needs a header and a divider row`);
    into.push({ t: 'table', head: rows[0], rows: rows.slice(2) });
  } else if (/^([-*] |\d+\. )/.test(line)) {
    const ordered = /^\d+\. /.test(line);
    const mark = ordered ? /^\d+\. / : /^[-*] /;
    const items = [];
    while (i < lines.length && (mark.test(lines[i]) || (/^\s+\S/.test(lines[i]) && items.length))) {
      if (mark.test(lines[i])) items.push(lines[i].replace(mark, '').trim());
      else items[items.length - 1] += ` ${lines[i].trim()}`;
      i++;
    }
    into.push({ t: ordered ? 'ol' : 'ul', items });
  } else if (/^!\[/.test(line)) {
    const m = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)\s*$/.exec(line);
    if (!m) throw new Error(`line ${i + 1}: an image goes on its own line as ![alt](src "caption")`);
    into.push({ t: 'img', alt: m[1], src: m[2], ...(m[3] ? { caption: m[3] } : {}) });
    i++;
  } else {
    const body = [];
    while (i < lines.length && !blank(lines[i]) && !starts(lines[i])) body.push(lines[i++].trim());
    into.push({ t: 'p', x: body.join(' ') });
  }
}
if (!sections.length) throw new Error('no "## " sections found');
const left = JSON.stringify([intro, sections]).match(/\[(INTERNAL-LINK|IMAGE|CHART)[^\]]*\]/i);
if (left) throw new Error(`a draft marker is still in the text: ${left[0]}`);

const slug = meta.slug || basename(src, '.md');
const post = {
  slug,
  title: meta.title,
  description: meta.description,
  published: meta.date,
  ...(meta.lastUpdated && meta.lastUpdated !== meta.date ? { modified: meta.lastUpdated } : {}),
  kicker: meta.kicker || 'Buyer’s guide',
  heroAlt: meta.og_image_alt,
  tags: meta.tags || [],
  intro,
  takeaways,
  sections,
};
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'blog', `${slug}.ts`);
writeFileSync(
  out,
  `// Generated by scripts/blog-from-md.mjs from the reviewed draft. Edit the draft and run the script again.\nimport type { BlogPost } from './types';\n\nconst post: BlogPost = ${JSON.stringify(post, null, 2)};\n\nexport default post;\n`
);
console.log(`Wrote ${out}: ${sections.length} sections, ${takeaways.length} takeaways`);

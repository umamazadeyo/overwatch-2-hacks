import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const tsPath = new URL('../src/data/blog/posts.ts', import.meta.url);
// dynamic import won't work on ts - parse JSON portion
const raw = readFileSync(tsPath, 'utf8');
const marker = 'export const blogPosts: BlogPostFull[] = ';
const start = raw.indexOf(marker) + marker.length;
const end = raw.lastIndexOf('];');
const posts = JSON.parse(raw.slice(start, end + 1));

function collectText(blocks) {
  const parts = [];
  for (const b of blocks) {
    if (b.text) parts.push(b.text);
    if (b.items) parts.push(...b.items);
    if (b.rows) parts.push(...b.rows.flat());
    if (b.headers) parts.push(...b.headers);
  }
  return parts.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

for (const post of posts) {
  const words = collectText(post.body).split(/\s+/).filter(Boolean).length;
  console.log(words.toString().padStart(4), post.slug);
}
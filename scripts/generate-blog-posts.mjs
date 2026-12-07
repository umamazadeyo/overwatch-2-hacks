/**
 * Generates src/data/blog/posts.ts — run: node scripts/generate-blog-posts.mjs
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { allPosts } from './blog-articles-all.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '../src/data/blog/posts.ts');

const file = `import type { BlogPostFull } from './types';
export const blogPosts: BlogPostFull[] = ${JSON.stringify(allPosts, null, 2)};
`;

writeFileSync(OUT, file, 'utf8');
console.log(`Wrote ${allPosts.length} posts to ${OUT}`);
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const postsRaw = readFileSync(join(root, 'src/data/blog/posts.ts'), 'utf8');
const marker = 'export const blogPosts: BlogPostFull[] = ';
const start = postsRaw.indexOf(marker) + marker.length;
const end = postsRaw.lastIndexOf('];');
const posts = JSON.parse(postsRaw.slice(start, end + 1));
const blogItems = posts.map(({ slug, title, tag, image, desc, date, readTime }) => ({
  slug,
  title,
  tag,
  image,
  desc,
  date,
  readTime,
}));

const enPath = join(root, 'src/i18n/en.ts');
let en = readFileSync(enPath, 'utf8');
const blogStart = en.indexOf('"blog":');
if (blogStart < 0) throw new Error('Could not locate blog section in en.ts');
const itemsStart = en.indexOf('"items":', blogStart);
if (itemsStart < 0) throw new Error('Could not locate blog.items in en.ts');
const arrayStart = en.indexOf('[', itemsStart);
let depth = 0;
let arrayEnd = arrayStart;
for (let i = arrayStart; i < en.length; i++) {
  const ch = en[i];
  if (ch === '[') depth++;
  if (ch === ']') {
    depth--;
    if (depth === 0) {
      arrayEnd = i;
      break;
    }
  }
}

const indent = '          ';
const itemsJson = JSON.stringify(blogItems, null, 2)
  .split('\n')
  .map((line, index) => (index === 0 ? line : indent + line))
  .join('\n');

const repaired = `${en.slice(0, arrayStart)}${itemsJson}${en.slice(arrayEnd + 1)}`;
writeFileSync(enPath, repaired, 'utf8');
console.log(`Synced ${blogItems.length} blog card blurbs in en.ts`);
// Round twelve of the daily make.fun Boost X bounty.
// Reads POSTS.json, sanity-checks it, writes the entry list out.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.MAKEFUN_BOT_DIR ?? '.';
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`boost12: ${message}`);
  process.exit(1);
}

let data: { posts?: unknown };
try {
  data = JSON.parse(readFileSync(join(base, 'POSTS.json'), 'utf8'));
} catch {
  fail('POSTS.json unreadable');
}

const list = data.posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  fail('want 1-4 posts');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;
const ids = new Set<string>(); // post ids seen so far
const clean: string[] = [];
let author = '';

for (const item of list) {
  if (typeof item !== 'string') fail('entries must be strings');
  const link = item.trim();
  const match = pattern.exec(link);
  if (!match) fail(`bad link ${link}`);
  if (!author) author = match[1].toLowerCase();
  if (match[1].toLowerCase() !== author) fail('mixed authors');
  if (ids.has(match[2])) fail('duplicate post');
  ids.add(match[2]);
  clean.push(link);
}

if (author === 'makefunai') fail('entrant cannot be the pool');

mkdirSync(target, { recursive: true });
writeFileSync(join(target, 'POSTS.json'), JSON.stringify({ posts: clean }, null, 2) + '\n');
console.log(`boost12 ok: ${clean.length} by @${author}`);

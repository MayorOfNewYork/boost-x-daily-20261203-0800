// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// Node 22+, standard library only. It copies POSTS.json from the repository
// root into the output directory and exits 0. The posts themselves are the
// entry: up to 4 posts on X from one public account, each quoting or replying
// directly to a different post by @makefunai. Nothing this program writes is
// scored; the house reads POSTS.json from the repository and the posts' counts
// from X.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/x\.com\/[^\/]+\/status\/\d+$/;

// POSTS.json must name 1 to 4 posts, each an x.com status address from the
// one account that made them. Refuse a malformed list instead of copying it:
// a bad address ties to no pool post and the entry is refused at submission.
function loadPosts(): string[] {
  const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  const data: unknown = JSON.parse(raw);
  if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
  const posts = (data as { posts: unknown[] }).posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !POST_URL.test(post)) {
      throw new Error(`POSTS.json holds a bad post address: ${String(post)}`);
    }
  }
  return posts as string[];
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  loadPosts();
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

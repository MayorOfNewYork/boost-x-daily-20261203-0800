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

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

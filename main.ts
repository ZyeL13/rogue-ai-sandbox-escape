// ROGUE AI: SANDBOX ESCAPE — make.fun entry program (Node 22, standard library only).
//
// The entry is the X post itself: an AI agent built a game from one prompt, made a
// 67-second video about it (ending with make.fun's referral end card), and the video
// was posted natively on X. This program's only job is to hand the gate the post's
// address: it copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');
let post;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
// Warn, don't fail, on a not-yet-real address: the gate itself refuses a
// placeholder post, and the starter's copy-always behaviour is the proven path.
if (typeof post.url !== 'string' || !/^https?:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+/.test(post.url)) {
  console.error(`Warning: POST.json does not name an X post yet: ${JSON.stringify(post.url)}`);
  console.error('Replace the placeholder with the posted video URL, e.g. https://x.com/xumuHL/status/<id>.');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`POST.json copied to ${OUTPUT_DIR}/POST.json (${post.url})`);

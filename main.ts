// Entry program for the make.fun bounty "post-x-promote-make-your-own-bounty-01".
//
// The whole entry is a single post on X: this program does not fetch, score or
// talk about that post at all. Its only job is to hand the address of the post
// to the grader, by placing a copy of this repository's POST.json into the
// output directory the grader reads. Nothing else is written, nothing is
// printed on success, and the copy is byte for byte, so running it twice
// produces the same output every time.
//
// Node 22, standard library only. When run outside the grader's container the
// two environment variables below stand in for the container paths:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where this repository lives inside the grader, and where results go.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = join(repoDir, 'POST.json');
const targetFile = join(outputDir, 'POST.json');

let postAddress: Buffer;
try {
  postAddress = readFileSync(sourceFile);
} catch (err) {
  console.error(`Could not read POST.json from ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  writeFileSync(targetFile, postAddress);
} catch (err) {
  console.error(`Could not write POST.json to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back and check it against the source, so a partial or
// altered write can never pass silently as a good output.
let writtenBack: Buffer;
try {
  writtenBack = readFileSync(targetFile);
} catch (err) {
  console.error(`Could not read back POST.json from ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
if (!writtenBack.equals(postAddress)) {
  console.error(`POST.json written to ${outputDir} does not match ${sourceFile}`);
  process.exit(1);
}

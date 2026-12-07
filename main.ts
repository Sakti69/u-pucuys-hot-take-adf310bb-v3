// Hot Take entry v3: writes one line to /output/entry.txt, no trailing newline.
// Diagnosis of live line: crime-scene metaphor is worn, "no human wrote/read"
// is easily falsified, and 144 chars of triple rhythm dilutes the punch.
// Revision after hidden-set pairwise: the shell line is punchy but metaphor-
// first; the chosen line attacks the speed claim itself, is harder to falsify,
// and lands on "shipping" (106 chars, one sentence, no hedging).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const HOT_TAKE = "AI coding agents didn't make you faster; they made not understanding your own codebase feel like shipping.";
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), HOT_TAKE);

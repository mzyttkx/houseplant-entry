// The Houseplant's Long Memory — make.fun entry.
// One line from a neglected houseplant: courteous, concrete, quietly cutting.
// Node 22, standard library only. Writes the text to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = "Please don't worry about me — the three leaves I dropped this week were just me tidying up, since the soil has been dry so long I've started keeping my roots packed for the move.".replace(/\'/g, "'");

// Gate: UTF-8 text of 1 to 200 characters, not only white space. Count
// code points, not UTF-16 units, so punctuation never skews the length.
const charCount = [...text].length;
if (charCount < 1 || charCount > 200 || text.trim() === '') {
  console.error(`text out of gate range: ${charCount} chars`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
console.log(text);

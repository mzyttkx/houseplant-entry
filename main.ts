// The Houseplant's Long Memory — make.fun entry.
// The note a neglected houseplant leaves for the person who forgot to
// water it: courteous on the surface, cutting underneath, one concrete
// detail of plant life, and no explanation of itself.
// Node 22, standard library only. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The note itself. It never complains outright: the dropped leaves are
// "tidying up", and the dry soil surfaces only as the reason the roots
// stay packed for a move nobody announced.
const note =
  "Please don't worry about me — the three leaves I dropped this week were just me tidying up, since the soil has been dry so long I've started keeping my roots packed for the move.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space. Count
// code points rather than UTF-16 units so the em dash counts once.
const charCount = [...note].length;
if (charCount < 1 || charCount > 200 || note.trim() === '') {
  console.error(`note out of gate range: ${charCount} chars`);
  process.exit(1);
}

// One line only: a stray newline or padding would blunt the note and
// risks reading as two entries, so refuse anything but a trimmed line.
if (/[\r\n]/.test(note) || note.trim() !== note) {
  console.error('note must be a single trimmed line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), note, 'utf8');
console.log(note);

// T-103 — Your Dog's One-Line Yelp Review of Living With You
// Node, no dependencies, no network.
// Writes exactly one line (79 characters) to /output/entry.txt.
// Deterministic: same output on every run.
//
// The line is a one-star Yelp review in the dog's own voice:
// the rating, the complaint, the thing it keeps coming back for.
// One exact household detail — neighbour Gary, who waves at
// everyone except the dog — turned into the joke, with the
// escalation ("Twice.") as the twist in the final clause.
// Gate: /output/entry.txt must be 1–199 UTF-8 characters, one line;
// this entry is 79 characters, one line, no trailing newline.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One star: I peed on Gary's roses because he waves at everyone except me. Twice.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUT}`);

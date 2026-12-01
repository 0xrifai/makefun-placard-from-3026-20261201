import { mkdirSync, writeFileSync } from "node:fs";

// One museum wall card, one sentence, 1-280 characters, for "Placard from
// 3026": a deadpan year-3026 gallery label explaining an ordinary 2026
// household object — the electric kettle — to future archaeologists, in the
// flat official voice of a real curatorial label, never winking.
// The gate checks /output/entry.txt is 1-280 characters of non-whitespace
// UTF-8 text.
const SENTENCE =
  "The electric kettle was a metal jug that boiled water by plugging itself into the wall, because in 2026 a household still heated water one jug at a time and waited beside it while it did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

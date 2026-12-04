import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence late excuse for the meeting (135 characters, one sentence).
const text =
  "Sorry I'm late \u2014 a street magician sawed me in half on the way here, and my other half wouldn't come back until the applause died down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");

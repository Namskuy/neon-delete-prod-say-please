// Bismillah — Delete Prod, Say Please, tier-check v2 (gate 1-200 chars).
// Twist: the one surviving row is Priya's own 2019 complaint about the
// backups; the disaster proves her right, and the restore happens
// around that single row. Named person + two times + quoted artifact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dear Priya, I'm so sorry — at 03:12 I deleted production: 2.14 million rows gone, my fault. One survived, your 2019 complaint: 'the backups worry me.' Please sit; I'll restore the rest around it.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.includes("Priya")) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-200, addressed)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

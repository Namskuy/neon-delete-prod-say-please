// Delete Prod, Say Please — polite apology, gate 1-200 characters.
// Comedy gap: 200 biscuits for 2 million deleted rows, tea made,
// 02:47 backup found, every row restored by hand.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm terribly sorry — I deleted production, entirely my fault. Tea is made, there are 200 biscuits for the 2 million rows, the 02:47 backup is found, and I'll restore every row by hand. Please, sit.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

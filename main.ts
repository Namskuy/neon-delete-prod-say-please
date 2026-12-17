// Bismillah. One polite note for a very impolite accident: the apology
// is addressed to the one person whose old warning turned out to be
// right, and her surviving complaint becomes the centre of the restore.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three beats, kept apart so each can be checked on its own: confess
// the deletion with its scale, reveal the single surviving row, then
// make the offer that closes the note.
const beats: string[] = [
  "Dear Priya, I'm so sorry — at 03:12 I deleted production: 2.14 million rows gone, my fault.",
  "One survived, your 2019 complaint: 'the backups worry me.'",
  "Please sit; I'll restore the rest around it.",
];

function composeNote(): string {
  // Guard the joins: a stray leading/trailing space in any beat would
  // silently change the submitted text, so refuse to compose at all
  // rather than ship a note that differs from the verified draft.
  for (const beat of beats) {
    if (beat !== beat.trim() || beat.includes("  ")) {
      throw new Error(`beat has stray whitespace: ${JSON.stringify(beat)}`);
    }
  }
  return beats.join(" ");
}

function checkGate(note: string): void {
  // The brief allows 1..200 characters; count code points, not bytes,
  // so the em dash does not inflate the length.
  const length = Array.from(note).length;
  if (length === 0) {
    throw new Error("entry.txt would be empty; gate needs at least 1 character");
  }
  if (length > 200) {
    throw new Error(`entry is ${length} characters; gate allows at most 200`);
  }
}

function main(): void {
  const note = composeNote();
  checkGate(note);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${note}\n`, "utf8");
}

main();

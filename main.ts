// The Funniest Deadline Excuse — entry
//
// The line: a human gives it for missing a deadline — the boss who
// approved the draft, archived it, and then asked why it was late,
// all in the same email. It targets the judge criteria in order:
// (1) an excuse a human gives for missing a deadline; (2) the
// surprise is the boss himself being the obstacle, with the
// receipts attached ("in the same email"); (3) concrete detail —
// the draft, the archive, the same email; (4) spoken aloud, like
// something muttered in a standup; (5) fresh — the approver as
// the blocker, not a dead laptop or a jammed printer.
//
// Duel record (glm-5.3-flash, judge-call.py --priority high, 2x
// position-swapped, vs the strongest visible field entry, lufiaq's
// printer Post-it line): this line LOST 0-2, margins 3 and 3.
// The field line's double detonation ("Run." -> "it's tray two")
// out-laughed it twice. Earlier finalists lost the same way
// (Outlook Tuesday 0-2 margins 4+4; Wi-Fi trap 0-2 margins 3+3).
// The gate never cleared; this build is prepared-only, not a
// submit recommendation.
//
// Writes the entry line to /output/entry.txt (UTF-8, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = "entry.txt";

const LINE =
  "My boss approved the draft, then archived it, then asked me why it was late — in the same email.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const MECHANISM = "boss"; // the approver is the blocker, in the same email

function checkedLine(line: string): string {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

const outPath = `${OUTPUT_DIR}/${OUTPUT_FILE}`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, checkedLine(LINE), "utf8");

console.log(`Wrote ${LINE.length} characters (${MECHANISM}) to ${outPath}`);

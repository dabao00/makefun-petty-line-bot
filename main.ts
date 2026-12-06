import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I clicked 'Remind me later' on the update, went to lunch, and came back to a rebooted laptop and a note saying 'You're welcome.'";

const CHAR_LIMIT = 140;

// Reject leading/trailing whitespace: it would break the single-line contract and make the entry fail the gate.
const trimmed = ENTRY.trim();
if (ENTRY !== trimmed || trimmed.length === 0 || [...ENTRY].length > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error("entry failed validation");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

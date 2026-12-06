import { mkdirSync, writeFileSync } from "node:fs";

// Final line: the program asks permission, ignores the answer, then takes credit. The betrayal is small and exact — a fake choice, a forced reboot, a smug thank-you. 128 chars, limit 140.
const ENTRY =
  "I clicked 'Remind me later' on the update, went to lunch, and came back to a rebooted laptop and a note saying 'You're welcome.'";

const CHAR_LIMIT = 140;
const entryLen = [...ENTRY].length;
if (ENTRY !== ENTRY.trim() || ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit with no leading or trailing whitespace.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

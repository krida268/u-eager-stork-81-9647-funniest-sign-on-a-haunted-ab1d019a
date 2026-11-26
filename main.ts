// Funniest Sign on a Haunted Server Room Door
// Writes the door sign to <output>/entry.txt
// (MAKEFUN_OUTPUT_DIR when set, otherwise /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sign: a deadpan warning a ghost would tape to the server room door.
const SIGN = "WARNING: The ghost in rack 4 is still on hold with support. Do not reboot it.";

// The gate allows 1-120 UTF-8 characters, no trailing newline; this sign is 77.
if (SIGN.length < 1 || SIGN.length > 120) {
  throw new Error("sign outside the 1-120 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SIGN, "utf8");

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.jpg");

// One picture, no caption: a penguin on the night shift at a tiny lighthouse,
// nightcap, scarf and a mug of cocoa, keeping the lamp lit for a sleepy boat.
const bytes = readFileSync(src);
if (bytes.length < 3 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  throw new Error("entry.jpg is not a JPEG (bad header)");
}

mkdirSync(out, { recursive: true });
const dest = join(out, "entry.jpg");
copyFileSync(src, dest);
console.log("entry.jpg copied to " + dest + " (" + statSync(dest).size + " bytes, JPEG header OK)");

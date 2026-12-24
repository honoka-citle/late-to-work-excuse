import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "My alarm and I entered negotiations; it offered snooze, I countered with dignity, and somehow we both overslept the meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");

// What You'd Do With Your Last $100 — one line, 212 characters.
// The program writes the entry to /output/entry.txt, exactly as judged.
// One sentence, first person: $89 boots + $11 bus fare = the last $100.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd buy my dad the $89 boots he's needed for 6 winters and spend the last $11 on the bus home to watch him try them on — because the man who walked me to school in cracked shoes deserves to walk home in new ones.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

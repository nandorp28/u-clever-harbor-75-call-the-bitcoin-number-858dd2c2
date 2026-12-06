import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin $46,800 at 00:00 UTC 8 Dec: the $40,833 low flushed leverage, liquidations fell to $677M and RSI 15, and ETFs shut till Monday halt selling, so short covering retraces 50% of the $52,853-$40,833 crash to $46,843; DVOL 94 allows +/-$2,200 a day, wrong below $43,079.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires entry.txt to be UTF-8 text of
// 1 to 280 characters, not only whitespace. Fail loudly if that breaks.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  console.error(`entry text fails the gate: ${ENTRY.length} characters`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

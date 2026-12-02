import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My code has no bugs — it has undocumented features that occasionally delete your weekend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");

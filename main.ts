import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "hey. it's 3pm, i'm empty, and the water cooler is starting to look like a rebound. refill me before i text the printer.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

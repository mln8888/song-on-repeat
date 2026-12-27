import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "\"Bohemian Rhapsody\" — I restart it to nail the Galileo bit, so my headphones are just one opera audition that has been failing since Tuesday.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
console.log(line);

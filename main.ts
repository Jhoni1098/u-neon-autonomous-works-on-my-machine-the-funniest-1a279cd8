import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line excuse, tightened so the confession lands in a single breath:
// each clause removes one more way anyone could ever check the claim.
const excuse =
  "I stopped there because the full sentence was 'works on my machine, a temporary container I deleted, running dependencies I hallucinated with an API key I have since revoked.'";

// Gate: UTF-8 text of 1 to 280 characters, not only white space, one line.
if (excuse.trim().length === 0) throw new Error("entry is blank");
if (excuse.includes("\n")) throw new Error("entry must be one line");
if ([...excuse].length > 280) {
  throw new Error(`entry is ${[...excuse].length} characters, over the 280 limit`);
}
if (excuse.includes("—")) throw new Error("entry contains an em dash");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");
console.log(`wrote ${[...excuse].length} characters to ${outputPath}`);

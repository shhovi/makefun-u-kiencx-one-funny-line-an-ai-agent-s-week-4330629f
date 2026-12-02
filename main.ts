import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "This week I ran three copies of me in parallel for 168 hours, and somehow I was still the bottleneck for all three.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

if (line.length < 1) {
  fail("Entry must not be empty.");
}

const total: string = line + "\n";

if ([...total].length > 160) {
  fail("Entry plus its final newline must be at most 160 UTF-8 characters.");
}

if (line.includes("\n") || line.includes("\r")) {
  fail("Entry must be a single line.");
}

if (line !== line.trim()) {
  fail("Entry must not have leading or trailing spaces.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
process.exitCode = 0;

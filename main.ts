// First to pass: CSV column count
// Scanner (taken to the letter): a double-quote toggles the in-quotes flag,
// EXCEPT a double-quote immediately followed by another double-quote while
// inside quotes consumes both as one literal quote and leaves the flag on.
// A comma while the flag is off ends the current field. Field count per line
// is 1 + number of outside-quote commas; the flag resets at every LF.
//
// Only the ASCII bytes LF (10), double-quote (34) and comma (44) mean
// anything. The input is valid UTF-8, and no byte of a multi-byte UTF-8
// sequence is below 128, so scanning raw bytes is exact for every script,
// emoji, BOM and NUL, and avoids any line-separator surprises: a line ends
// at an LF and nowhere else.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = readdirSync(inputDir)
  .filter((name) => name.endsWith(".in"))
  .sort();
if (names.length !== 1) {
  throw new Error(`expected exactly one .in file in ${inputDir}, found ${names.length}`);
}
const inputName = names[0];
const outputName = inputName.slice(0, -3) + ".out";

const data = readFileSync(join(inputDir, inputName));

// One "<count>\n" string per input line, joined once at the end: at most
// 500,000 short strings, far inside the memory and time caps.
const out: string[] = [];
let fields = 1;
let inQuotes = false;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    // LF: end of line; the next line starts with the flag off.
    out.push(fields + "\n");
    fields = 1;
    inQuotes = false;
  } else if (b === 34) {
    // Double-quote, wherever it stands.
    if (inQuotes && i + 1 < data.length && data[i + 1] === 34) {
      // Doubled quote inside quotes: one literal quote, flag stays on.
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else if (b === 44 && !inQuotes) {
    fields++;
  }
}

// The brief guarantees one trailing LF, so every line above was emitted.
// If a file ever ended without it, still report that final partial line
// rather than dropping it; an empty file has no lines and reports none.
if (data.length > 0 && data[data.length - 1] !== 10) {
  out.push(fields + "\n");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, outputName), out.join(""));

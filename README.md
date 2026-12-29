# First to pass: CSV column count

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/aangerk/csv-column-count-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/aangerk/csv-column-count-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78
Repository: `csv-column-count-20261229`

## Entry

`main.ts` reads the single `.in` file from `$MAKEFUN_INPUT_DIR` (default
`/input`) and writes the matching `.out` file to `$MAKEFUN_OUTPUT_DIR`
(default `/output`): one decimal field count per input line, each followed
by an LF.

## Method

The brief's scanner, taken to the letter, in one pass over the raw bytes:

- A double-quote toggles the in-quotes flag wherever it stands, except a
  double-quote immediately followed by another double-quote while inside
  quotes consumes both as one literal quote and leaves the flag on.
- A comma while the flag is off starts a new field, so a line's field count
  is 1 plus its outside-quote commas; an empty line has one field.
- A line ends at an LF and nowhere else; the flag resets on every new line,
  so a quote left open never carries into the next line.

Only the ASCII bytes LF, `"` and `,` mean anything, and no byte of a
multi-byte UTF-8 sequence is below 128, so byte scanning is exact for every
script, emoji, byte-order mark and NUL, and no other separator character
(vertical tab, U+2028, …) can split a line. One linear pass over at most
12,000,000 bytes keeps every case far inside its time cap.

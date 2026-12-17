# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/C-kamei/makefun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/C-kamei/makefun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

CSV dedupe for the make.fun bounty: the fastest, leanest correct Node 22
program wins. It reads one CSV from `/input/<id>.in` (or
`$MAKEFUN_INPUT_DIR`) and writes the deduplicated CSV to `/output/<id>.out`
(or `$MAKEFUN_OUTPUT_DIR`): the header printed once unchanged, exact
duplicate data rows removed keeping the first occurrence in original order,
rows compared as whole lines, a single trailing empty line ignored, and
every output line ending with a newline.

One read, one split, one `Set` pass, one join — no CSV parsing (rows are
compared as whole lines, so quotes and commas inside a row are opaque),
no dependencies. The judge compares this program, so the program also
copies its own source to `/output/entry.txt`, the text the judge reads
(the gate caps it at 1000 characters).

Checked against 16 local cases (work + hold-out sets, including header-only,
no trailing newline, empty data rows, CRLF, quoted fields, and a 50,000-row
input) with zero mismatches. Entry: main.ts, 915 bytes.

Try make.fun: https://make.fun/r/fk5m5avs

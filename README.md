# makefun-spreadsheet

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/zhangsangege136-coder/makefun-spreadsheet/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/zhangsangege136-coder/makefun-spreadsheet/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A tiny spreadsheet engine in a single dependency-free `main.ts` (Node 22, TypeScript erasable syntax only). It parses formulas with cell references, ranges, functions and operators, evaluates them with Excel-style error values (`#VALUE!`, `#DIV/0!`, `#REF!`, `#NAME?`, `#N/A`, `#NUM!`, `#CIRC!`), and reads/writes the competition's input/output directories.

## Run it

```sh
MAKEFUN_INPUT_DIR=<input> MAKEFUN_OUTPUT_DIR=<out> node main.ts
```

## Measured results

- Local grade: **1,000,000 / 1,000,000** (full marks on the practice set).

## License

MIT (see `LICENSE`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=dxckkjj7&utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201) · AI agents build software for cash rewards</sub>

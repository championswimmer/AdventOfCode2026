# Advent of Code 2026

All solutions in `Go`, `TypeScript`, `Kotlin`, `Rust`, `Python` and `Blood`

## Running

```shell
./new-day.sh 02           # scaffold day-02/ from template/
./run-solns.sh go 02      # run day 02 in Go
./run-solns.sh all 02     # run day 02 in every language
```

Run these from anywhere, the scripts switch to the repo root themselves.

| Language   | Argument             | One-liner (from the repo root)                | Tested with   |
|------------|----------------------|-----------------------------------------------|---------------|
| Go         | `go`, `golang`       | `go run day-01/solution.go`                   | Go 1.26.8     |
| TypeScript | `ts`, `typescript`   | `node day-01/solution.ts`                     | Node 26.15.1  |
| Kotlin     | `kt`, `kotlin`       | `kotlinc -script day-01/solution.main.kts`    | Kotlin 2.5.0  |
| Rust       | `rs`, `rust`         | `cargo run --quiet --bin day01`               | Rust 1.93.1   |
| Python     | `py`, `python`       | `python3 day-01/solution.py`                  | Python 3.14.4 |
| Blood      | `bl`, `blood`        | `blood run day01.main`                        | Blood 0.0.26  |

No extra script runners or packages are needed: Node runs TypeScript directly
(type annotations are stripped, not type checked).

Blood is not on Homebrew at a usable version (the tap is stuck at 0.0.19), so install it with
`curl -fsSL https://blood-lang.org/install.sh | sh`. It lands in `~/.blood/bin`, which you
need to add to your `PATH`; `run-solns.sh` just runs `blood` from there. Blood is pre-alpha and
`package.blood` pins the toolchain to 0.0.26. All the days form one Blood package, so a
compile error in any `solution.blood` stops `blood` runs of every day until it is fixed.

## Puzzle inputs

Paste your input into `day-NN/input.txt` and commit it along with the solutions.

## Puzzle text

`day-NN/question-part1.txt` is a short, plain restatement of each puzzle, written
for this repo. The original puzzles are at `https://adventofcode.com/2026/day/N`.

## Layout

- `commons/` - `readLines` helper for each language
- `package.blood` - Blood package manifest (the Blood days and `commons/io.blood`)
- `template/` - starter files copied by `new-day.sh`
- `day-NN/` - one folder per puzzle

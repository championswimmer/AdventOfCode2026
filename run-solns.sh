#!/usr/bin/env sh
# Run one day's solution: ./run-solns.sh <go|ts|kt|rs|py|bl|all> <day>
cd "$(dirname "$0")" || exit 1

# Blood installs to ~/.blood/bin and does not add itself to PATH
command -v blood >/dev/null 2>&1 || PATH="$HOME/.blood/bin:$PATH"

solve() {
  case $1 in
    go | golang)     set -- go go run "day-$2/solution.go" ;;
    ts | typescript) set -- typescript node "day-$2/solution.ts" ;;
    kt | kotlin)     set -- kotlin kotlinc -script "day-$2/solution.main.kts" ;;
    rs | rust)       set -- rust cargo run --quiet --bin "day$2" ;;
    py | python)     set -- python python3 "day-$2/solution.py" ;;
    bl | blood)      set -- blood blood run "day$2.main" ;;
    *)
      echo "Unknown language: $1 (use go, ts, kt, rs, py, bl or all)" >&2
      return 1
      ;;
  esac

  echo "Running $1 solution for day $DAY"
  shift
  time "$@"
}

LANGUAGE=$1
DAY=$2

if [ -z "$LANGUAGE" ]; then
  echo "Which language? (go, ts, kt, rs, py, bl, all) "
  read -r LANGUAGE
fi

if [ -z "$DAY" ]; then
  echo "Which day? (01, 02, ...) "
  read -r DAY
fi

# accept 1 as well as 01
case $DAY in
  [1-9]) DAY=0$DAY ;;
esac

if [ ! -d "day-$DAY" ]; then
  echo "day-$DAY does not exist, create it with: ./new-day.sh $DAY" >&2
  exit 1
fi

if [ ! -f "day-$DAY/input.txt" ]; then
  echo "day-$DAY/input.txt is missing, paste your puzzle input there" >&2
  exit 1
fi

if [ "$LANGUAGE" = all ]; then
  status=0
  for language in go ts kt rs py bl; do
    solve "$language" "$DAY" || status=1
  done
  exit $status
fi

solve "$LANGUAGE" "$DAY"

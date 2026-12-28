#!/usr/bin/env sh
# Scaffold a day from template/: ./new-day.sh 02
set -e
cd "$(dirname "$0")"

case $1 in
  0[1-9] | 1[0-9] | 2[0-5]) DAY=$1 ;;
  *) echo "usage: $0 <day: 01..25>" >&2; exit 1 ;;
esac

DIR="day-$DAY"
if [ -e "$DIR" ]; then
  echo "$DIR already exists" >&2
  exit 1
fi

mkdir "$DIR"
for file in template/solution.*; do
  sed "s/__DAY__/$DAY/g" "$file" > "$DIR/$(basename "$file")"
done
: > "$DIR/input.txt"

printf '\n[[bin]]\nname = "day%s"\npath = "day-%s/solution.rs"\n' "$DAY" "$DAY" >> Cargo.toml

echo "Created $DIR - paste your puzzle input into $DIR/input.txt"

import os
import sys

sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from commons.io import readLines


def part1(lines):
    return 0


def part2(lines):
    return 0


def main():
    lines = readLines("day-__DAY__/input.txt")

    print("Part 1:", part1(lines))
    print("Part 2:", part2(lines))


main()

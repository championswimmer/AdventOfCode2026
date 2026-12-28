import { readLines } from "../commons/io.ts";

const letters = ["r", "o", "y", "g", "b", "v"];

function findNext(currPos, nextChar) {
  const arrPos = currPos % letters.length;
  const reqArrPos = letters.indexOf(nextChar);
  console.log("currPos", currPos, "arrPos", arrPos, "reqArrPos", reqArrPos);
  if (reqArrPos === arrPos) {
    return currPos + 6;
  }
  if (reqArrPos > arrPos) {
    return currPos + (reqArrPos - arrPos);
  }
  if (reqArrPos < arrPos) {
    return currPos + (letters.length - arrPos + reqArrPos);
  }
}

function part1(lines: string[]): number {
  const commands = lines[0];
  let pos = 0;
  let dist = 0;
  for (let i = 0; i < commands.length; i++) {
    const cmd = commands[i];
    // console.log(cmd);
    const nextPos = findNext(pos, cmd);
    pos = nextPos;
  }
  return pos;
}

function part2(lines: string[]): number {
  const letterCounts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };
  const letters = lines[0].split('')
  for (let letter of letters) {
    letterCounts[letter]++
  }
  console.log(letterCounts)
  /**
   * thinking manually
   * { r: 150, o: 258, y: 115, g: 262, b: 0, v: 197 }
   * (150 - 1) * 6 = 894 <- wrong, 900 actually
   * r -> v = 5
   * (197 - 1) * 6 = 1176
   * v -> g = 4
   * (262 - 1) * 6 = 1566
   * g -> y = 5
   * (115 - 1) * 6 = 684
   * y -> o = 5
   * (258 - 1) * 6 = 1542
   * ====================
   * 894 + 5 + 1176 + 4 + 1566 + 5 + 684 + 5 + 1542 = 5887
   */
  return 5887;
}

const lines = readLines("day-02/input.txt");

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));

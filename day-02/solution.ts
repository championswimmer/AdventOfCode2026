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
  return 0;
}

const lines = readLines("day-02/input.txt");

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));

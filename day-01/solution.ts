import { readLines } from "../commons/io.ts";

function linesToCounts(lines: string[]): Array<[number, number]> {
  const counts = {};
  lines.forEach(line => {
    const num = line;
    // console.log(num)
    if (!counts[num]) {
      counts[num] = 1
    } else {
      counts[num]++
    }
    // console.log(counts)
  })
  let countArr = [];
  for (let num in counts) {
    countArr.push([Number(num), counts[num]])
  }
  countArr = countArr.sort((a,b) => b[1] - a[1])
  // console.log(countArr)
  return countArr
}

function part1(lines: string[]): number {
  const countArr = linesToCounts(lines)

  return countArr[0][0] * countArr[1][0] * countArr[2][0];
}

function part2(lines: string[]): number {
  const countArr = linesToCounts(lines)
  const n = countArr.length

  return countArr[n-1][0] * countArr[n-2][0] * countArr[n-3][0];
}

const lines = readLines("day-01/input.txt");

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));

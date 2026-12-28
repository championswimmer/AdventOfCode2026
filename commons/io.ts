import { readFileSync } from "node:fs";

export function readLines(path: string): string[] {
  const text = readFileSync(path, "utf8").replace(/\n$/, "");
  return text === "" ? [] : text.split("\n");
}

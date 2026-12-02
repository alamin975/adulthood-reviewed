// Adulthood, Reviewed in One Sentence — make.fun entry (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
// Writes a one-sentence product review of adulthood to /output/entry.txt (gate: UTF-8, 1-160 chars, at most 25 words).
import { mkdirSync, writeFileSync } from "node:fs";

// Part 1: the review's opening.
const part1 = `Adulthood: one star — bought the freedom, got the bills, and the instruction manual was just `;

// Part 2: the punchline.
const part2 = `a mortgage and a group chat about bins.`;

const entry = part1 + part2;

function main(): void {
  const text = entry.trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1-160`);
  }
  if (words.length < 1 || words.length > 25) {
    throw new Error(`entry word count ${words.length} outside 1-25`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote "${text}" (${words.length} words, ${text.length} chars) to /output/entry.txt`);
}

main();

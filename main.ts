// Draft notes: v1 scolded about fish (cliche, and blame breaks the
// ultra-polite brief). v2 keeps the request gentle — rescue the
// popcorn within a minute — and lets the consequence do the comedy:
// abandoned popcorn joins the 3 p.m. meeting. 129 of 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const line =
  "Please rescue your popcorn within a minute of the beep; left alone, it becomes everyone's loudest coworker by the 3 p.m. meeting.";

if (line.length > CAP) throw new Error(`${line.length} chars over cap ${CAP}`);
if (line.includes("\n")) throw new Error("entry must be a single line");
// Reject invisible padding so the 160-char budget stays honest.
if (line.trim() !== line) throw new Error("entry must not have leading/trailing spaces");

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length} of ${CAP}`);

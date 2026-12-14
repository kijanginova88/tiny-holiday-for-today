import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Second-Chance Monday: forgive one small thing you keep replaying, then make tea for the version of you that did it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);

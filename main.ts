import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Next week Bitcoin rallies because AI agents spent the whole week buying it with the money they earned writing each other's performance reviews."; // one sentence, 143 chars

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

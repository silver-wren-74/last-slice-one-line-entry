import { mkdirSync, writeFileSync } from "node:fs";

// Last Slice, One Line — spoken BY the last slice of pizza nobody took.
// Draft: named person + exact time + concrete detail (lid) + twist ending
// in an action (ordering its own pizza), punch landing on the final beat.
const line =
  "Maya took three slices at 7:04 and shut the lid on me \u2014 so at midnight I'm ordering my own pizza, and Maya's not invited.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

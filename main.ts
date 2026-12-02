import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one plain-text line, a 1-star review of Planet Earth.
// The competition gate accepts UTF-8 text of 1 to 159 characters,
// not only white space, so the line is checked before it is written.
const REVIEW =
  "One star. Gravity keeps dropping me, the weather is inconsistent, " +
  "and management has not responded in 4.5 billion years.";

if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`review of ${REVIEW.length} characters does not fit the gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, { encoding: "utf8" });

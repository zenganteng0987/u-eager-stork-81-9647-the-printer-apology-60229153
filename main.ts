import { mkdirSync, writeFileSync } from "node:fs";

// The Printer Apology — one line from an office printer to its office.
// Chosen line: apology up front, printer gripes in the middle
// (cheap paper, slapped when it jams), punch at the end (colour).
const entry =
  "Sorry I ate your report. You feed me paper cheaper than your patience, slap me when I jam, and still ask for colour.";

if (entry.length > 120 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

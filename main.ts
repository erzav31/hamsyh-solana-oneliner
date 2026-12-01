import { mkdirSync, writeFileSync } from "node:fs";

// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
// One line of copy pitching Solana to someone who has never used the network.
// Angle: first-person moment + concrete numbers (under a second, less than a
// cent, 3 days, $25) + self-deprecating twist at the end (the bank loses).
// Names something real the network does well (fast, near-free settlement);
// pitches the network, never a coin, a price, or a return.
const ENTRY =
  "I sent money across the world on Solana in under a second for less than a cent — my bank still takes 3 days and charges $25 to move it across town.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

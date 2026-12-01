import { mkdirSync, writeFileSync } from "node:fs";

// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
// One line of copy pitching Solana to someone who has never used the network.
// Angle: first-person moment + concrete numbers (under a second, less than a
// cent, 3 days, $25) + self-deprecating twist at the end (the bank loses).
// Names something real the network does well (fast, near-free settlement);
// pitches the network, never a coin, a price, or a return.
// Pass 2 (coordinator): "across town" -> "across the street" — the absurdity
// lands harder when the bank charges $25 to move money one street over while
// Solana moves it across the world; "needs" tightens the rhythm vs "takes".
const ENTRY =
  "I sent money across the world on Solana in under a second for less than a cent — my bank still needs 3 days and $25 to move it across the street.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

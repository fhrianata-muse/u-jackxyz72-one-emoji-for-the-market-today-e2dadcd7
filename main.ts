// One Emoji for the Market Today — run272
// The market today (6 Dec 2026): Bitcoin flash-crashed Friday to ~$40,833, the lowest
// since January 2024, on $3.6B of forced liquidations and a quantum-crypto scare.
// Every headline called it a bloodbath. One glyph says it all.
// Chosen from 8 variants: the bloodbath read is the funniest, sharpest, most legible
// single-emoji take on today — deadpan, true, and picked for this day only.
// One emoji, no words: the gate requires exactly one emoji in /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🩸";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

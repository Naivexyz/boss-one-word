// One Word for the Boss.
// Exactly one word describing my boss. The program writes it to
// <output>/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output for local
// checks) and prints exactly that word to stdout. Deterministic:
// no input, no network, no randomness, no clock.
//
// First draft: the classic single-word boss complaint, the one
// every office worker reaches for first.
// Revised: "Micromanager" is the first word anyone reaches for, so
// it loses on freshness. A coined compound names the specific habit
// instead: this boss's meetings reproduce — one meeting exists only
// to schedule the next meeting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Calls a meeting to plan the next meeting, then a retro on both.
const WORD = "Meetingbreeder";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), WORD, "utf8");
console.log(WORD);

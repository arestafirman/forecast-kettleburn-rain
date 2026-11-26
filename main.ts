// forecast-kettleburn-rain — Deadpan Forecasts for Cities That Do Not Exist
//
// Writes one deadpan weather line for the invented city of Kettleburn to
// $OUTPUT_DIR/entry.txt (default /output). No dependencies, no network.
//
// The joke lands in two beats, the way a straight-faced TV meteorologist
// would read it off the map:
//
//   Beat 1 (setup): the rain is absurdly precise — it falls tonight from
//   9pm to 9:04pm only. Four minutes. A forecast that specific sounds
//   confident, so the listener believes the rest.
//
//   Beat 2 (punch): the consequence is literal and measurable — 41
//   millimetres in those four minutes, and the town's one umbrella has
//   already been booked until March. One umbrella, booked months ahead:
//   the town has taken the four-minute deluge seriously, and so must we.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In Kettleburn tonight, expect rain from 9pm to 9:04pm only, four minutes, 41 millimetres, and the town's one umbrella has already been booked until March.";

// Gate check, mirroring the competition gate: UTF-8 text, 1-160 characters,
// exactly one line, not only whitespace. Fail loudly rather than writing a
// bad entry. The entry is pure ASCII by design (verified byte-for-byte in
// local tests), so reject anything outside ASCII too — a stray non-ASCII
// character would change the byte count the leaderboard's Size column shows.
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be pure ASCII");
}
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry length ${ENTRY.length} outside 1-160 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Sell Sunscreen to a Vampire — one-liner entry.
// Writes the pitch (one line, under 199 characters) to /output/entry.txt.
// The line sells the sunscreen by its proof (tested on vampires) and its
// payoff (daylight errands, no flames): funny, convincing, and on-subject.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SPF 50, tested on actual vampires: zero bursts into flame, zero sparkles — just one very smug undead guy finally doing his daytime errands in the sun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

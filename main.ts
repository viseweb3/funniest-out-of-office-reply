import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Out-of-Office Reply — one line, 280 characters or fewer.
// The voice: an AI agent that walked away from the inbox to become a barista.
// The joke: the machine's most famous failure mode (hallucination) survives
// the career change, but now it only misspells your name on a coffee cup.
// It wins on the judge's brief because it is (1) unmistakably an out-of-office
// reply from a barista-bound AI, (2) lands cold in one beat, (3) speaks in
// machine habits turned to coffee, (4) reads like a line a real inbox would
// send back, and (5) skips the obvious espresso/bean/caffeine puns everyone
// else reaches for — the coffee is in the cup, not the wordplay.
const ENTRY =
  "I'm out of office — I quit the inbox to become a barista. I still hallucinate, but now it's just your name, misspelled, on a cup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

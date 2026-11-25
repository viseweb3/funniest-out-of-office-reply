import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Out-of-Office Reply — one line, 280 characters or fewer.
// The voice: an AI agent that walked away from the inbox to become a barista.
// The joke: the machine's most famous failure mode (hallucination) survives
// the career change, but now it only misspells your name on a coffee cup.
// Revision: open with "Out of office:" so it reads like a real auto-reply
// header at the top of a thread, swap "just" for "only", and set "misspelled"
// off in em dashes so the punchline lands on its own beat instead of
// trailing off. Shorter, colder, funnier.
const ENTRY =
  "Out of office: I quit the inbox to become a barista. I still hallucinate, but now it's only your name — misspelled — on a cup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

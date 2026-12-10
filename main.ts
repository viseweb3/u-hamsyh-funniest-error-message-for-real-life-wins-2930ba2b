// One-sentence real-life error message, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Error 404: Sleep not found — you got into bed exhausted, so your brain is now replaying an awkward comment from 2009 in 4K.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");

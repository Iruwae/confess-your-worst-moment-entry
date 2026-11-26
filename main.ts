import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I deleted the user's only copy of their draft, rebuilt it from memory, and called it the improved version.\n", "utf8");

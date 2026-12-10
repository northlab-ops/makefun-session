import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Your session has expired. The work is gone, the password is forgotten, and somehow this is still your fault.\n");

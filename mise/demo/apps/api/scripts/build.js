import { cpSync, mkdirSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });
cpSync("src", "dist", { recursive: true });
writeFileSync(
  "dist/BUILD",
  `${new Date().toISOString()} · node ${process.version}\n`,
);
console.log("dist/ construit avec node", process.version);

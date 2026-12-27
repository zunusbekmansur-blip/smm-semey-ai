// Показывает, какие заглушки в квадратных скобках ещё не заменены.
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../src/data/", import.meta.url);
let found = 0;

for (const file of readdirSync(dir)) {
  if (file === "placeholders.ts") continue;
  readFileSync(new URL(file, dir), "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (line.trimStart().startsWith("*") || line.trimStart().startsWith("/")) return;
      if (/"\[[^"]+\]"|:\s*(PRICE|AMOUNT)\b/.test(line)) {
        found += 1;
        console.log(`src/data/${file}:${i + 1}  ${line.trim()}`);
      }
    });
}

console.log(found ? `\nОсталось заполнить: ${found}` : "Все заглушки заменены.");

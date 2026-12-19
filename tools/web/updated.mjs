// Sinh web/updated.json: thoi diem sua doi that cua tung nguon theo git log cua file rieng
// (legado/books/*.json, legado/rss/*.json). Khoa trung voi id trong app.js; gia tri { t: ms, f: duong dan file }.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outFile = process.argv[2] || "web/updated.json";
const targets = [
  ["legado/books", "book", "bookSourceName", "bookSourceUrl"],
  ["legado/rss", "rss", "sourceName", "sourceUrl"],
];

const map = {};
for (const [dir, kind, nameKey, urlKey] of targets) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith(".json") || file === "sources.json") continue;
    const path = join(dir, file);
    let raw;
    try {
      raw = JSON.parse(readFileSync(path, "utf8"));
    } catch {
      continue;
    }
    const entry = Array.isArray(raw) ? raw[0] : raw;
    if (!entry || typeof entry !== "object") continue;
    const name = String(entry[nameKey] ?? "");
    if (!name) continue;
    const url = String(entry[urlKey] ?? "");
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", path], { encoding: "utf8" }).trim();
    if (!date) continue;
    const ms = Date.parse(date);
    if (!Number.isFinite(ms)) continue;
    const id = `${kind}:${name}:${url}`;
    const filePath = path.replace(/\\/g, "/");
    if (!map[id] || ms > map[id].t) map[id] = { t: ms, f: filePath };
  }
}

writeFileSync(outFile, JSON.stringify(map, null, 0) + "\n");
console.log(`${outFile}: ${Object.keys(map).length} nguon`);

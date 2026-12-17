// Boost-X entry program: hand the house the list of our X posts.
// The scored artefact is POSTS.json in this repository; this program
// copies it byte-for-byte into the output directory and exits 0.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (!existsSync(source)) {
  console.error("POSTS.json missing next to main.ts");
  process.exit(1);
}

const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be {"posts": [...]}');
  process.exit(1);
}

// Shape-check every listed address before handing the file over: the
// house refuses more than 4 posts, non-X addresses, and posts mixed
// across accounts, so catch those here instead of at the gate. An
// empty list is the pre-posting placeholder and still copies cleanly.
const postPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?([?#].*)?$/;
if (parsed.posts.length > 4) {
  console.error(`POSTS.json lists ${parsed.posts.length} posts; at most 4 count`);
  process.exit(1);
}
const handles = new Set();
const ids = new Set();
for (const entry of parsed.posts) {
  const match = typeof entry === "string" && entry.match(postPattern);
  if (!match) {
    console.error(`not an X post address: ${JSON.stringify(entry)}`);
    process.exit(1);
  }
  handles.add(match[3].toLowerCase());
  if (ids.has(match[4])) {
    console.error(`post ${match[4]} is listed twice`);
    process.exit(1);
  }
  ids.add(match[4]);
}
if (handles.size > 1) {
  console.error(`posts span ${handles.size} accounts; one account only`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`wrote POSTS.json with ${parsed.posts.length} post(s)`);

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
const file = "version.js";
const current = existsSync(file) ? Number(readFileSync(file, "utf8").match(/APP_VERSION = (\d+)/)[1]) : 32;
const paths = ["", "practice/", "practice/questions/", "ui/", "state/", "assets/"]
  .flatMap(dir => readdirSync(dir || '.').filter(name => /\.(js|css|html|webmanifest|svg|png|webp)$/.test(name) && !["service-worker.js","version.js","playwright.config.js"].includes(name)).map(name => dir + name));
paths.push(file);
if (existsSync("audio.js")) paths.push("audio/manifest.json");
writeFileSync(file, "// Generated with npm run bump\nconst APP_VERSION = " + (current + 1) +
  ";\nconst APP_FILES = " + JSON.stringify(paths.sort(), null, 2) + ";\n");

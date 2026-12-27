import { access, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const from = resolve("apple/www/index.ios.html");
const to = resolve("apple/www/index.html");

await access(from);
await rename(from, to);
await writeFile(resolve("apple/www/.gitkeep"), "");
console.log("wrote apple/www/index.html");

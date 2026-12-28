import { build } from "esbuild";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";

const budgets = JSON.parse(
  readFileSync(new URL("../size-budgets.json", import.meta.url)),
);
const results = [];

for (const [name, { entry, symbol, limit }] of Object.entries(budgets)) {
  let bytes;
  if (entry.endsWith(".css")) {
    bytes = readFileSync(entry);
  } else {
    const { outputFiles } = await build({
      stdin: {
        contents: symbol
          ? "export { " + symbol + ' } from "./' + entry + '";'
          : 'export * from "./' + entry + '";',
        resolveDir: process.cwd(),
      },
      bundle: true,
      minify: true,
      format: "esm",
      platform: "browser",
      external: ["react", "react-dom"],
      write: false,
    });
    bytes = outputFiles[0].contents;
  }
  const gzip = gzipSync(bytes, { level: 9 }).length;
  results.push({ name, gzip, limit, remaining: limit - gzip });
  if (gzip > limit) process.exitCode = 1;
}
console.table(results);
if (process.exitCode)
  console.error(
    "Bundle budget exceeded. Inspect the dependency change before adjusting limits.",
  );

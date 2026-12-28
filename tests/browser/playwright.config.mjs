import { defineConfig } from "@playwright/test";

const cwd = process.env.CONSUMER_DIR;
if (!cwd) throw new Error("Run bun run check:consumers from the project root");

const apps = [
  {
    name: "vite",
    port: 4173,
    command: "vite preview --host 127.0.0.1 --strictPort",
  },
  { name: "next", port: 4174, command: "next start --hostname 127.0.0.1" },
];

export default defineConfig({
  testMatch: "consumer.pw.mjs",
  workers: 1,
  reporter: "list",
  outputDir: "../../test-results",
  snapshotPathTemplate: "{outputDir}/{projectName}/{arg}{ext}",
  updateSnapshots: "none",
  use: {
    browserName: "chromium",
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  },
  webServer: [
    ...apps,
    {
      port: 4175,
      command: "vite preview --outDir reference --host 127.0.0.1 --strictPort",
    },
  ].map(({ port, command }) => ({
    cwd,
    command: "./node_modules/.bin/" + command + " --port " + port,
    url: "http://127.0.0.1:" + port,
    reuseExistingServer: false,
  })),
  projects: apps.map(({ name, port }) => ({
    name,
    use: { baseURL: "http://127.0.0.1:" + port },
  })),
});

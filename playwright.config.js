import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.mjs",
  webServer: {
    command: "python3 -m http.server 8029 --bind 127.0.0.1",
    url: "http://127.0.0.1:8029", stderr: "ignore"
  },
  use: { baseURL: "http://127.0.0.1:8029", viewport: {width: 390, height: 844} },
  projects: [{name:"chromium"}, {name:"webkit", use:{browserName:"webkit"}}]
});

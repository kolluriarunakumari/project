const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  timeout: 30000,
  retries: 1,
  reporter: [["list"], ["html", { outputFolder: "playwright-report" }]],

  webServer: {
    command: "node src/userService.js",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 10000,
  },

  use: {
    baseURL: "http://localhost:3000/login",
    headless: true,
    screenshot: "on",
    video: "retain-on-failure",
  },

  projects: [
    { name: "Chrome",  use: { browserName: "chromium" } },
    { name: "Firefox", use: { browserName: "firefox"  } },
    { name: "Safari",  use: { browserName: "webkit"   } },
  ],
});
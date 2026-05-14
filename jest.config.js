module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],   // Jest only runs .test.js
  testPathIgnorePatterns: [".*\\.spec\\.js$"],  // ✅ ignore Playwright files
  collectCoverageFrom: ["src/**/*.js"],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  verbose: true,
  testTimeout: 10000
};
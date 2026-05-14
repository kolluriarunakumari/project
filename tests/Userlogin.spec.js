// tests/e2e/userLogin.spec.js
// Playwright E2E Tests — User ID, Password & Account ID Validation
// Install: npm install --save-dev @playwright/test
// Run:     npx playwright test

const { test, expect } = require("@playwright/test");

// ─── Config ──────────────────────────────────────────────────────────────────
// Replace with your actual login page URL
const LOGIN_URL = "https://localhost:3000/login";

const VALID_USER = {
  userId: "user123",
  password: "Secure@123",
  accountId: "ACC-123456"
};

// ═══════════════════════════════════════════════════════════
//  GROUP 1: Valid Login Flow
// ═══════════════════════════════════════════════════════════
test.describe("Valid User Login", () => {

  test("should login successfully with valid userId, password and accountId", async ({ page }) => {
    await page.goto(LOGIN_URL);

    // Fill in login form
    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);

    // Submit
    await page.click('button[type="submit"]');

    // Assert redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator("h1")).toContainText("Welcome");
  });

  test("should show user account details after successful login", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    // Account ID should be visible on dashboard
    await expect(page.locator(".account-id")).toContainText(VALID_USER.accountId);
  });

});

// ═══════════════════════════════════════════════════════════
//  GROUP 2: Invalid User ID Scenarios
// ═══════════════════════════════════════════════════════════
test.describe("Invalid User ID Validation", () => {

  test("should show error for empty user ID", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    "");
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-userId")).toContainText("User ID is required");
  });

  test("should show error for user ID shorter than 4 characters", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    "abc");
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-userId")).toContainText("User ID must be at least 4 characters");
  });

  test("should show error for user ID with special characters", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    "user@#!");
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-userId")).toContainText("User ID must be alphanumeric");
  });

});

// ═══════════════════════════════════════════════════════════
//  GROUP 3: Invalid Password Scenarios
// ═══════════════════════════════════════════════════════════
test.describe("Invalid Password Validation", () => {

  test("should show error for empty password", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  "");
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-password")).toContainText("Password is required");
  });

  test("should show error for password without uppercase letter", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  "secure@123");
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-password")).toContainText("Password must contain an uppercase letter");
  });

  test("should show error for password shorter than 8 characters", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  "Ab1@");
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-password")).toContainText("Password must be at least 8 characters");
  });

  test("should show error for password without special character", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  "Secure123");
    await page.fill('input[name="accountId"]', VALID_USER.accountId);
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-password")).toContainText("Password must contain a special character");
  });

});

// ═══════════════════════════════════════════════════════════
//  GROUP 4: Invalid Account ID Scenarios
// ═══════════════════════════════════════════════════════════
test.describe("Invalid Account ID Validation", () => {

  test("should show error for empty account ID", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', "");
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-accountId")).toContainText("Account ID is required");
  });

  test("should show error for wrong account ID format", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', "12345");
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-accountId")).toContainText("Account ID must follow format ACC-XXXXXX");
  });

  test("should show error when account ID does not match user", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', "ACC-999999");
    await page.click('button[type="submit"]');

    await expect(page.locator(".error-accountId")).toContainText("Account ID does not belong to this user");
  });

});

// ═══════════════════════════════════════════════════════════
//  GROUP 5: UI & Security Checks
// ═══════════════════════════════════════════════════════════
test.describe("UI and Security Checks", () => {

  test("should mask password field input", async ({ page }) => {
    await page.goto(LOGIN_URL);
    const passwordInput = page.locator('input[name="password"]');
    await expect(passwordInput).toHaveAttribute("type", "password");
  });

  test("should disable submit button when fields are empty", async ({ page }) => {
    await page.goto(LOGIN_URL);
    const submitBtn = page.locator('button[type="submit"]');
    await expect(submitBtn).toBeDisabled();
  });

  test("should lock account after 3 failed login attempts", async ({ page }) => {
    await page.goto(LOGIN_URL);

    for (let i = 0; i < 3; i++) {
      await page.fill('input[name="userId"]',    VALID_USER.userId);
      await page.fill('input[name="password"]',  "WrongPass@1");
      await page.fill('input[name="accountId"]', VALID_USER.accountId);
      await page.click('button[type="submit"]');
      await page.waitForTimeout(500);
    }

    await expect(page.locator(".error-global")).toContainText("Account locked");
  });

  test("should clear form fields on reset button click", async ({ page }) => {
    await page.goto(LOGIN_URL);

    await page.fill('input[name="userId"]',    VALID_USER.userId);
    await page.fill('input[name="password"]',  VALID_USER.password);
    await page.fill('input[name="accountId"]', VALID_USER.accountId);

    await page.click('button[type="reset"]');

    await expect(page.locator('input[name="userId"]')).toHaveValue("");
    await expect(page.locator('input[name="password"]')).toHaveValue("");
    await expect(page.locator('input[name="accountId"]')).toHaveValue("");
  });

});
require("dotenv").config();
const axios = require("axios");

const BASE_URL = process.env.API_BASE_URL || "https://api.example.com";

// ─── Validators (used by Unit Tests) ─────────────────────────────────────────

/**
 * Validates user ID format: alphanumeric, 4–20 chars
 */
function validateUserId(userId) {
  if (!userId || typeof userId !== "string") return false;
  return /^[a-zA-Z0-9]{4,20}$/.test(userId.trim());
}

/**
 * Validates password:
 *  - Min 8 chars
 *  - At least one uppercase, one lowercase, one digit, one special char
 */
function validatePassword(password) {
  if (!password || typeof password !== "string") return false;
  const rules = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)
  ];
  return rules.every(Boolean);
}

/**
 * Validates account ID format: "ACC-" followed by 6 digits
 */
function validateAccountId(accountId) {
  if (!accountId || typeof accountId !== "string") return false;
  return /^ACC-\d{6}$/.test(accountId.trim());
}

// ─── API Calls (used by API Tests) ───────────────────────────────────────────

/**
 * POST /auth/login — authenticate a user
 */
async function loginUser(userId, password) {
  const response = await axios.post(`${BASE_URL}/auth/login`, {
    userId,
    password
  });
  return response.data;
}

/**
 * GET /accounts/:accountId — fetch account details
 */
async function getAccount(accountId, authToken) {
  const response = await axios.get(`${BASE_URL}/accounts/${accountId}`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });
  return response.data;
}

/**
 * POST /users/validate — validate user credentials + account together
 */
async function validateUserCredentials(userId, password, accountId) {
  const response = await axios.post(`${BASE_URL}/users/validate`, {
    userId,
    password,
    accountId
  });
  return response.data;
}

module.exports = {
  validateUserId,
  validatePassword,
  validateAccountId,
  loginUser,
  getAccount,
  validateUserCredentials
};
const express = require("express");
const app = express();
app.use(express.json());

app.get("/login", (req, res) => {
  res.send(`
    <html><body>
      <input id="userId" type="text" placeholder="User ID"/>
      <input id="password" type="password" placeholder="Password"/>
      <input id="accountId" type="text" placeholder="Account ID"/>
      <button id="submit" type="submit">Login</button>
    </body></html>
  `);
});

app.post("/login", (req, res) => {
  const { userId, password, accountId } = req.body;
  // your existing validation logic here
  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
const axios = require("axios");
const MockAdapter = require("axios-mock-adapter");
const {
  loginUser,
  getAccount,
  validateUserCredentials
} = require("../SRC/userService");

// Set up mock adapter — intercepts all axios calls
const mock = new MockAdapter(axios);

const BASE_URL = process.env.API_BASE_URL || "https://api.example.com";

// ═══════════════════════════════════════════════════════════
//  API TESTS — POST /auth/login
// ═══════════════════════════════════════════════════════════
describe("API: loginUser()", () => {
  afterEach(() => mock.reset());

  test("returns token on successful login", async () => {
    mock.onPost(`${BASE_URL}/auth/login`).reply(200, {
      token: "mock-jwt-token-abc123",
      userId: "user123",
      message: "Login successful"
    });

    const result = await loginUser("user123", "Secure@123");

    expect(result.token).toBe("mock-jwt-token-abc123");
    expect(result.userId).toBe("user123");
    expect(result.message).toBe("Login successful");
  });

  test("throws error on invalid credentials (401)", async () => {
    mock.onPost(`${BASE_URL}/auth/login`).reply(401, {
      error: "Invalid credentials"
    });

    await expect(loginUser("user123", "WrongPass")).rejects.toThrow();
  });

  test("throws error when server is unavailable (500)", async () => {
    mock.onPost(`${BASE_URL}/auth/login`).reply(500);

    await expect(loginUser("user123", "Secure@123")).rejects.toThrow();
  });
});

// ═══════════════════════════════════════════════════════════
//  API TESTS — GET /accounts/:accountId
// ═══════════════════════════════════════════════════════════
describe("API: getAccount()", () => {
  afterEach(() => mock.reset());

  test("returns account data for a valid account ID", async () => {
    mock.onGet(`${BASE_URL}/accounts/ACC-123456`).reply(200, {
      accountId: "ACC-123456",
      owner: "user123",
      status: "active",
      balance: 1500.00
    });

    const result = await getAccount("ACC-123456", "mock-jwt-token-abc123");

    expect(result.accountId).toBe("ACC-123456");
    expect(result.owner).toBe("user123");
    expect(result.status).toBe("active");
  });

  test("throws error for non-existent account (404)", async () => {
    mock.onGet(`${BASE_URL}/accounts/ACC-999999`).reply(404, {
      error: "Account not found"
    });

    await expect(getAccount("ACC-999999", "mock-jwt-token")).rejects.toThrow();
  });

  test("throws error when token is invalid (403)", async () => {
    mock.onGet(`${BASE_URL}/accounts/ACC-123456`).reply(403, {
      error: "Forbidden"
    });

    await expect(getAccount("ACC-123456", "bad-token")).rejects.toThrow();
  });
});

// ═══════════════════════════════════════════════════════════
//  API TESTS — POST /users/validate (combined validation)
// ═══════════════════════════════════════════════════════════
describe("API: validateUserCredentials()", () => {
  afterEach(() => mock.reset());

  test("returns valid=true when all credentials are correct", async () => {
    mock.onPost(`${BASE_URL}/users/validate`).reply(200, {
      valid: true,
      userId: "user123",
      accountId: "ACC-123456",
      message: "All credentials validated successfully"
    });

    const result = await validateUserCredentials(
      "user123",
      "Secure@123",
      "ACC-123456"
    );

    expect(result.valid).toBe(true);
    expect(result.userId).toBe("user123");
    expect(result.accountId).toBe("ACC-123456");
  });

  test("returns valid=false for mismatched account and user", async () => {
    mock.onPost(`${BASE_URL}/users/validate`).reply(200, {
      valid: false,
      message: "Account does not belong to this user"
    });

    const result = await validateUserCredentials(
      "user123",
      "Secure@123",
      "ACC-999999"
    );

    expect(result.valid).toBe(false);
  });

  test("throws error on bad request payload (400)", async () => {
    mock.onPost(`${BASE_URL}/users/validate`).reply(400, {
      error: "Missing required fields"
    });

    await expect(
      validateUserCredentials("", "", "")
    ).rejects.toThrow();
  });
});

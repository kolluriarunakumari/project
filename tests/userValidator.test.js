const {
  validateUserId,
  validatePassword,
  validateAccountId
} = require("../SRC/userService");

// ═══════════════════════════════════════════════════════════
//  UNIT TESTS — validateUserId
// ═══════════════════════════════════════════════════════════
describe("validateUserId()", () => {
  describe("valid user IDs", () => {
    test("accepts alphanumeric IDs in range 4–20 chars", () => {
      expect(validateUserId("user123")).toBe(true);
      expect(validateUserId("JOHN")).toBe(true);
      expect(validateUserId("arunakumari1234")).toBe(true);
    });
  });

  describe("invalid user IDs", () => {
    test("rejects IDs shorter than 4 characters", () => {
      expect(validateUserId("abc")).toBe(false);
    });

    test("rejects IDs longer than 20 characters", () => {
      expect(validateUserId("a".repeat(21))).toBe(false);
    });

    test("rejects IDs with special characters", () => {
      expect(validateUserId("user@123")).toBe(false);
      expect(validateUserId("user name")).toBe(false);
    });

    test("rejects null, undefined, and empty values", () => {
      expect(validateUserId(null)).toBe(false);
      expect(validateUserId(undefined)).toBe(false);
      expect(validateUserId("")).toBe(false);
    });
  });
});

// ═══════════════════════════════════════════════════════════
//  UNIT TESTS — validatePassword
// ═══════════════════════════════════════════════════════════
describe("validatePassword()", () => {
  describe("valid passwords", () => {
    test("accepts a strong password meeting all criteria", () => {
      expect(validatePassword("Secure@123")).toBe(true);
      expect(validatePassword("Hello!World9")).toBe(true);
    });
  });

  describe("invalid passwords", () => {
    test("rejects passwords shorter than 8 characters", () => {
      expect(validatePassword("Ab1@")).toBe(false);
    });

    test("rejects passwords missing an uppercase letter", () => {
      expect(validatePassword("secure@123")).toBe(false);
    });

    test("rejects passwords missing a lowercase letter", () => {
      expect(validatePassword("SECURE@123")).toBe(false);
    });

    test("rejects passwords missing a digit", () => {
      expect(validatePassword("Secure@Pass")).toBe(false);
    });

    test("rejects passwords missing a special character", () => {
      expect(validatePassword("Secure123")).toBe(false);
    });

    test("rejects null, undefined, and empty values", () => {
      expect(validatePassword(null)).toBe(false);
      expect(validatePassword(undefined)).toBe(false);
      expect(validatePassword("")).toBe(false);
    });
  });
});

// ═══════════════════════════════════════════════════════════
//  UNIT TESTS — validateAccountId
// ═══════════════════════════════════════════════════════════
describe("validateAccountId()", () => {
  describe("valid account IDs", () => {
    test("accepts correctly formatted account IDs (ACC-XXXXXX)", () => {
      expect(validateAccountId("ACC-123456")).toBe(true);
      expect(validateAccountId("ACC-000001")).toBe(true);
    });
  });

  describe("invalid account IDs", () => {
    test("rejects wrong prefix", () => {
      expect(validateAccountId("ACT-123456")).toBe(false);
      expect(validateAccountId("123456")).toBe(false);
    });

    test("rejects wrong digit count", () => {
      expect(validateAccountId("ACC-12345")).toBe(false);   // 5 digits
      expect(validateAccountId("ACC-1234567")).toBe(false); // 7 digits
    });

    test("rejects letters in the digit portion", () => {
      expect(validateAccountId("ACC-12345A")).toBe(false);
    });

    test("rejects null, undefined, and empty values", () => {
      expect(validateAccountId(null)).toBe(false);
      expect(validateAccountId(undefined)).toBe(false);
      expect(validateAccountId("")).toBe(false);
    });
  });
});

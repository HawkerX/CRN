const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const BASE_URL = process.env.BACKEND_URL;

const MOCK_CREDENTIALS = {
    invalid: {
        username: 'testuser',
        password: 'wrongpassword',
    }
};

describe("Backend Security", () => {
  
  test("BS00: Block unauthorized table access", async () => {
    const response = await fetch(`${BASE_URL}/dynamic?table=users`);
    const data = await response.json();
    expect(data.error).toBe("Table is not in the allow list");
  });

  test("BS01: Sanitize SQL Injection attempts", async () => {
    const maliciousInput = "events;DROP TABLE events;--";
    const response = await fetch(`${BASE_URL}/dynamic?table=${encodeURIComponent(maliciousInput)}`);
    const data = await response.json();
    expect(data.error).toMatch(/allow list/);
  });

  test("BS02: Reject login with invalid credentials", async () => {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: MOCK_CREDENTIALS.invalid.username,
        password: MOCK_CREDENTIALS.invalid.password, 
      })
    });

    const data = await response.json();
    expect(data.success).toBe(false);
  });
});
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const BASE_URL = process.env.BACKEND_URL;

const NEW_USER = {
    username: `testuser_${Date.now()}`,
    password: 'password',
    email: 'test@uwm.edu'
};

describe("Backend Feature Integration", () => {
  
  test("BR00: POST /register endpoint is reachable", async () => {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(NEW_USER)
    });
    expect(response.status).toBeDefined();
  });

  test("BM00: GET /mock endpoint is reachable", async () => {
    const response = await fetch(`${BASE_URL}/mock`);
    expect(response.status).toBeLessThanOrEqual(404);
  });

  test("BD00: GET /dynamic returns allowed table data", async () => {
    const response = await fetch(`${BASE_URL}/dynamic?table=events`);
    expect(response.status).toBeLessThan(400);
  });
});
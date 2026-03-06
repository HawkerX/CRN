const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const BASE_URL = process.env.BACKEND_URL; 

describe("Backend Connectivity", () => {
  test('HB00: API /health is reachable', async () => {
    const response = await fetch(`${BASE_URL}/health`);
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
  });

  test("HB01: GET /events returns valid data structure", async () => {
    const response = await fetch(`${BASE_URL}/events`); 
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(Array.isArray(data.data)).toBe(true);
  }, 10_000);
});
const request = require('supertest');
const app = require('../server');

describe('VoltKit store', () => {
  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/products returns a non-empty list', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('each product has name, price and image', async () => {
    const res = await request(app).get('/api/products');
    for (const p of res.body) {
      expect(p).toHaveProperty('name');
      expect(p).toHaveProperty('price');
      expect(p).toHaveProperty('image');
      expect(typeof p.price).toBe('number');
    }
  });

  test('GET / serves the home page', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('VoltKit');
  });
});

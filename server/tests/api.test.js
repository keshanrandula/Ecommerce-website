import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../src/config/db.js';
import app from '../src/app.js';

dotenv.config();

let server;
let baseUrl;
let dbConnected = false;

describe('LankaCraft API Automated Tests', () => {
  before(async () => {
    if (process.env.MONGO_URI) {
      try {
        await connectDB();
        dbConnected = true;
      } catch {
        dbConnected = false;
      }
    }

    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (dbConnected) {
      await mongoose.disconnect();
    }
  });

  it('GET /api/health returns 200 OK and Helmet security headers', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'LankaCraft API');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  });

  it('GET /api/unknown-endpoint returns 404 JSON error', async () => {
    const res = await fetch(`${baseUrl}/api/unknown-endpoint`);
    assert.equal(res.status, 404);
  });

  it('POST /api/auth/register rejects missing required fields with 400', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'incomplete@example.com' }),
    });
    assert.equal(res.status, 400);
  });

  it('POST /api/auth/login rejects malformed email with 400', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email', password: 'password123' }),
    });
    assert.equal(res.status, 400);
  });

  it('Protected routes reject missing or invalid JWT tokens with 401', async () => {
    const profileRes = await fetch(`${baseUrl}/api/auth/profile`);
    assert.equal(profileRes.status, 401);

    const adminRes = await fetch(`${baseUrl}/api/admin/stats`, {
      headers: { Authorization: 'Bearer invalid.jwt.token' },
    });
    assert.equal(adminRes.status, 401);

    const createProdRes = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer demo-artisan-jwt-token',
      },
      body: JSON.stringify({ name: 'Test Craft', price: 1500 }),
    });
    assert.equal(createProdRes.status, 401);
  });

  it('POST /api/chat rejects empty message with 400', async () => {
    const res = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ' }),
    });
    assert.equal(res.status, 400);
  });

  it('GET /api/categories, /api/products, and /api/artisans return database records', async (t) => {
    if (!dbConnected) {
      t.skip('Database not connected');
      return;
    }

    const [cats, prods, arts] = await Promise.all([
      fetch(`${baseUrl}/api/categories`).then((r) => r.json()),
      fetch(`${baseUrl}/api/products`).then((r) => r.json()),
      fetch(`${baseUrl}/api/artisans`).then((r) => r.json()),
    ]);

    assert.ok(Array.isArray(cats) && cats.length > 0, 'Categories should be non-empty');
    assert.ok(Array.isArray(prods) && prods.length > 0, 'Products should be non-empty');
    assert.ok(Array.isArray(arts) && arts.length > 0, 'Artisans should be non-empty');
  });

  it('POST /api/auth/login authenticates seeded artisan and returns JWT token', async (t) => {
    if (!dbConnected) {
      t.skip('Database not connected');
      return;
    }

    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'rohini@lankacraft.lk',
        password: 'password123',
      }),
    });
    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(data.role, 'artisan');
    assert.ok(typeof data.token === 'string' && data.token.length > 20);
  });
});

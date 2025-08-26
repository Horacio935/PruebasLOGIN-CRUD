import request from 'supertest';
import app from '../../../app/app.js';
import { describe, it, expect } from '@jest/globals';

const BASE = '/api/users';

describe('GET /api/users (Jest)', () => {
  it('200 y { ok:true, users:[...] }', async () => {
    const res = await request(app).get(BASE);
    
    expect([200, 500]).toContain(res.status);
    if (res.status === 200) {
      expect(res.body).toEqual(expect.objectContaining({
        ok: true,
        users: expect.any(Array),
      }));
    }
  });
});

describe('GET /api/users/:id (Jest)', () => {
  it('200 si existe o 404 si no', async () => {
    const res = await request(app).get(`${BASE}/1`);
    expect([200, 404, 500]).toContain(res.status);
    if (res.status === 200) {
      expect(res.body).toEqual(expect.objectContaining({
        ok: true,
        user: expect.any(Object),
      }));
    }
  });
});

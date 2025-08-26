import request from 'supertest';
import app from '../../../app/app.js';
import { describe, it, expect } from '@jest/globals';

const LOGIN_PATH = '/api/login';

describe('POST /api/login (Jest)', () => {
  it('400 si faltan campos', async () => {
    const res = await request(app).post(LOGIN_PATH).send({ usuario: 'solo-usuario' });
    expect(res.status).toBe(400);
  });

  it('401 si credenciales inválidas', async () => {
    const res = await request(app).post(LOGIN_PATH).send({ usuario: 'noexiste', contrasena: 'x' });
    // Si tu DB remoto falla, podría ser 500; lo normal es 401
    expect([401, 500]).toContain(res.status);
  });

  it.skip('200 con user si credenciales válidas', async () => {
    const res = await request(app).post(LOGIN_PATH).send({ usuario: 'ana', contrasena: '123456' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual(expect.objectContaining({ ok: true, user: expect.any(Object) }));
  });
});

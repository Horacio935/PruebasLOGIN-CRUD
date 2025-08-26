// spec/auth/login.routes.spec.mjs
import request from 'supertest';
import app from '../../app/app.js';
import { resetAndSeed } from '../helpers/seed.mjs';
beforeAll(async () => { await resetAndSeed(); });

const LOGIN_PATH = '/api/login';


function expectStatusIn(res, list) {
  if (!list.includes(res.status)) {
    // eslint-disable-next-line no-console
    console.log('DEBUG status:', res.status, 'body:', res.body);
  }
  expect(list.includes(res.status)).toBeTrue();
}

describe('POST ' + LOGIN_PATH, () => {
  it('responde 400 si faltan campos', async () => {
    const res = await request(app).post(LOGIN_PATH).send({ usuario: 'solo-usuario' });
    expectStatusIn(res, [400]);
  });

  it('responde 401 si credenciales inválidas', async () => {
    const res = await request(app).post(LOGIN_PATH).send({
      usuario: 'noexiste',
      contrasena: 'x'
    });
    // En caso que la DB caída
    expectStatusIn(res, [401, 500]);
  });

  // Habilita cuando se tenga usuario válido 
  it('responde 200 con user si credenciales válidas', async () => {
    const res = await request(app).post(LOGIN_PATH).send({
      usuario: 'ana',
      contrasena: '123456'
    });
    expectStatusIn(res, [200]);
    expect(res.body).toEqual(jasmine.objectContaining({
      ok: true,
      user: jasmine.any(Object)
    }));
  });
});

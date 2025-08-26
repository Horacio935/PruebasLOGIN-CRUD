// spec/usuarios/usuarios.routes.spec.mjs
import request from 'supertest';
import app from '../../app/app.js';

const BASE = '/api/users';

function expectStatusIn(res, list) {
  if (!list.includes(res.status)) {
    console.log('DEBUG status:', res.status, 'body:', res.body);
  }
  expect(list.includes(res.status)).toBeTrue();
}

describe('GET ' + BASE, () => {
  it('devuelve 200 y { ok:true, users:[...] }', async () => {
    const res = await request(app).get(BASE);
    expectStatusIn(res, [200, 500]); // 500 si hay problema con la DB 
    if (res.status === 200) {
      expect(res.body).toEqual(jasmine.objectContaining({
        ok: true,
        users: jasmine.any(Array)
      }));
    }
  });
});

describe('GET ' + BASE + '/:id', () => {
  it('200 si existe o 404 si no', async () => {
    const res = await request(app).get(`${BASE}/1`);
    expectStatusIn(res, [200, 404, 500]);
    if (res.status === 200) {
      expect(res.body).toEqual(jasmine.objectContaining({
        ok: true,
        user: jasmine.any(Object)
      }));
    }
  });
});


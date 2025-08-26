// spec/usuarios/usuarios.controller.spec.mjs
import bcrypt from 'bcryptjs';
import Usuario from '../../app/models/usuarios.model.js';              // <— default export
import { login } from '../../app/controllers/usuarios.controller.js';

// Respuesta fake Express
const fakeRes = () => {
  const res = {};
  res.status = jasmine.createSpy('status').and.callFake(() => res);
  res.json   = jasmine.createSpy('json').and.callFake(() => res);
  res.send   = jasmine.createSpy('send').and.callFake(() => res);
  return res;
};

describe('usuarios.controller - login (unit sin BD)', () => {
  it('200 con credenciales válidas (mock de DB y bcrypt)', async () => {
    const req = { body: { usuario: 'ana', contrasena: '123456' } };
    const res = fakeRes();

    spyOn(Usuario, 'findOne').and.resolveTo({
      id: 1, usuario: 'ana', contrasena: 'hash_guardado', nombre: 'Ana'
    });
    spyOn(bcrypt, 'compare').and.resolveTo(true);

    await login(req, res);

    expect(Usuario.findOne).toHaveBeenCalledWith({ where: { usuario: 'ana' } });
    expect(bcrypt.compare).toHaveBeenCalledWith('123456', 'hash_guardado');

    const code = res.status.calls.mostRecent()?.args?.[0] ?? 200;
    expect([200].includes(code)).toBeTrue();
    expect(res.json).toHaveBeenCalledWith(jasmine.objectContaining({
      ok: true,
      user: jasmine.any(Object)
    }));
  });

  it('401 con credenciales inválidas (mock sin usuario)', async () => {
    const req = { body: { usuario: 'noexiste', contrasena: 'x' } };
    const res = fakeRes();

    spyOn(Usuario, 'findOne').and.resolveTo(null);

    await login(req, res);

    expect(Usuario.findOne).toHaveBeenCalledWith({ where: { usuario: 'noexiste' } });
    const code = res.status.calls.mostRecent().args[0];
    expect([401].includes(code)).toBeTrue();
  });
});

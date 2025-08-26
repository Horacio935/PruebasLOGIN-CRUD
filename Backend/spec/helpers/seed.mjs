import bcrypt from 'bcryptjs';
import sequelize from '../../app/config/db.config.js';
import Usuario from '../../app/models/usuarios.model.js';

export async function resetAndSeed() {
  // ⚠️ Úsalo solo si tu usuario de Render puede ejecutar DDL en test
  await sequelize.sync({ force: true });
  const hash = await bcrypt.hash('123456', 10);
  await Usuario.create({
    nombre: 'Ana', apellido: 'Pérez',
    usuario: 'ana', contrasena: hash, creado_en: new Date()
  });
}

import { DataTypes } from 'sequelize';
import sequelize from '../config/db.config.js'; // <— instancia directa

const Usuario = sequelize.define('usuarios', {
  id:        { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
  nombre:    { type: DataTypes.STRING, allowNull: true },
  apellido:  { type: DataTypes.STRING, allowNull: true },
  usuario:   { type: DataTypes.STRING, allowNull: false }, // si tu lógica lo requiere obligatorio
  contrasena:{ type: DataTypes.STRING, allowNull: true },
  rostro:    { type: DataTypes.BLOB,   allowNull: true },  // en Postgres = BYTEA
  creado_en: { type: DataTypes.DATE,   allowNull: true }
}, {
  tableName: 'usuarios',
  timestamps: false
});

export default Usuario;

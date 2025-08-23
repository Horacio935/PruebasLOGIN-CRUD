// app/models/Usuario.js
import { DataTypes } from "sequelize";
import db from "../config/db.config.js";

const Usuario = db.sequelize.define(
  "usuarios",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nombre: { type: DataTypes.STRING, allowNull: true },
    apellido: { type: DataTypes.STRING, allowNull: true },
    usuario: { type: DataTypes.STRING, allowNull: true },
    contrasena: { type: DataTypes.STRING, allowNull: true },
    rostro: { type: DataTypes.BLOB, allowNull: true },   // BYTEA en Postgres
    creado_en: { type: DataTypes.DATE, allowNull: true }
  },
  {
    tableName: "usuarios",
    timestamps: false // tu tabla ya trae "creado_en"
    // schema: "public"  // descomenta si tu tabla no esta en public
  }
);

export default Usuario;
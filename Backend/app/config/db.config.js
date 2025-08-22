// app/config/dg.config.js
import { Sequelize } from "sequelize";
import env from "./env.js";

const sequelize = new Sequelize(env.database, env.username, env.password, {
  host: env.host,
  dialect: env.dialect,
  dialectOptions: { ssl: { require: true, rejectUnauthorized: false } },
  pool: {
    max: env.pool.max,
    min: env.pool.min,
    acquire: env.pool.acquire,
    idle: env.pool.idle
  },
  logging: false
});

const db = { Sequelize, sequelize };
export default db;

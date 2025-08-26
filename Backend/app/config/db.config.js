import { Sequelize } from 'sequelize';
import env from './env.js';

const sequelize = new Sequelize(env.database, env.username, env.password, {
  host: env.host,
  dialect: env.dialect,        // 'postgres'
  pool: env.pool,
  logging: false,
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false } // Render
  }
});

export default sequelize; // <— default = instancia
export { sequelize };

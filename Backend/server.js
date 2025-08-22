// server.js
import express from "express";
import cors from "cors";
import db from "./app/config/db.config.js";
import authRoutes from "./app/routers/route.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(express.json());

try {
  await db.sequelize.authenticate();
  console.log("✅ Conexión establecida con PostgreSQL");

  // Montamos rutas de API
  app.use("/api", authRoutes);

  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  });
} catch (err) {
  console.error("❌ Error de conexión con PostgreSQL:", err.message);
  process.exit(1);
}

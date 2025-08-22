// app/routers/auth.routes.js
import express from "express";
import Usuario from "../models/usuarios.model.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  let { usuario, contrasena } = req.body || {};

  // Validación de entrada (no aceptamos vacío)
  if (typeof usuario !== "string" || typeof contrasena !== "string") {
    return res.status(400).json({ ok: false, error: "Faltan campos" });
  }
  usuario = usuario.trim();
  contrasena = contrasena.trim();
  if (!usuario || !contrasena) {
    return res.status(400).json({ ok: false, error: "Faltan campos" });
  }

  try {
    // Buscamos por 'usuario'. Si en BD está NULL, nunca coincidirá (lo cual es correcto).
    const user = await Usuario.findOne({ where: { usuario } });

    // Si no existe o su contraseña en BD es NULL => inválido
    if (!user || user.contrasena == null) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña inválidos" });
    }

    // Comparación en claro (porque tu tabla actual guarda texto plano).
    if (user.contrasena !== contrasena) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña inválidos" });
    }

    return res.json({
      ok: true,
      user: {
        id: user.id,
        nombre: user.nombre ?? "",
        apellido: user.apellido ?? "",
        usuario: user.usuario ?? ""
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ ok: false, error: "Error interno" });
  }
});

export default router;

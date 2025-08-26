// app/controllers/usuarios.controller.js
import bcrypt from "bcryptjs";
import Usuario from '../models/usuarios.model.js';
import { Op } from "sequelize";

const SALT_ROUNDS = 10;

// --- POST /login ---
export async function login(req, res) {
  let { usuario, contrasena } = req.body || {};

  if (typeof usuario !== "string" || typeof contrasena !== "string") {
    return res.status(400).json({ ok: false, error: "Faltan campos" });
  }
  usuario = usuario.trim();
  contrasena = contrasena.trim();
  if (!usuario || !contrasena) {
    return res.status(400).json({ ok: false, error: "Faltan campos" });
  }

  try {
    const user = await Usuario.findOne({ where: { usuario } });
    if (!user || user.contrasena == null) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña invalidos" });
    }

    // Soporte para contraseñas cifradas y (transitoriamente) planas.
    // 1) Intento con bcrypt (hash almacenado)
    let valido = false;
    try {
      valido = await bcrypt.compare(contrasena, user.contrasena);
    } catch (_) {
      // si falla el compare porque el campo no es un hash valido, seguimos
    }

    // 2) Fallback a texto plano por si tienes usuarios viejos sin hash
    if (!valido) {
      valido = user.contrasena === contrasena;
    }

    if (!valido) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña invalidos" });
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
}

// --- POST /register ---
export async function register(req, res) {
  try {
    const { id, nombre, apellido, usuario, contrasena } = req.body || {};

    // Validaciones basicas
    if (
      typeof usuario !== "string" ||
      typeof contrasena !== "string" ||
      !usuario.trim() ||
      !contrasena.trim()
    ) {
      return res.status(400).json({
        ok: false,
        error: "usuario y contrasena son obligatorios"
      });
    }

    // Verificar unicidad de 'usuario'
    const existente = await Usuario.findOne({ where: { usuario: usuario.trim() } });
    if (existente) {
      return res.status(409).json({ ok: false, error: "El usuario ya existe" });
    }

    // Hashear contraseña
    const hash = await bcrypt.hash(contrasena.trim(), SALT_ROUNDS);

    // Armar payload para crear (sin rostro; puede ser null)
    const payload = {
      nombre: typeof nombre === "string" ? nombre.trim() : null,
      apellido: typeof apellido === "string" ? apellido.trim() : null,
      usuario: usuario.trim(),
      contrasena: hash,
      creado_en: new Date()
      // rostro: null  // opcional, tu modelo lo permite como null
    };

    // Si tu tabla requiere 'id' manual y lo envias en el body, lo colocamos:
    if (id !== undefined && id !== null) {
      payload.id = id;
    }

    const nuevo = await Usuario.create(payload);

    return res.status(201).json({
      ok: true,
      user: {
        id: nuevo.id,
        nombre: nuevo.nombre ?? "",
        apellido: nuevo.apellido ?? "",
        usuario: nuevo.usuario ?? "",
        creado_en: nuevo.creado_en
      }
    });
  } catch (err) {
    console.error("Register error:", err);
    console.error("Register error:", err?.name, err?.errors?.map(e => e.message));

    // Mensaje amigable si falla por NOT NULL/constraint
    const msg =
      err?.name === "SequelizeUniqueConstraintError"
        ? "El usuario ya existe"
        : err?.name === "SequelizeValidationError"
        ? "Datos invalidos"
        : err?.original?.detail || "Error interno";

    return res.status(500).json({ ok: false, error: msg });
  }
}

// --- PUT /update/:id ---
export async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { nombre, apellido, usuario, contrasena } = req.body || {};

    // Existe el usuario?
    const actual = await Usuario.findByPk(id);
    if (!actual) return res.status(404).json({ ok: false, error: "Usuario no encontrado" });

    // Validar "usuario" unico si cambia
    if (typeof usuario === "string" && usuario.trim() && usuario.trim() !== actual.usuario) {
      const existe = await Usuario.findOne({
        where: { usuario: usuario.trim(), id: { [Op.ne]: Number(id) } }
      });
      if (existe) {
        return res.status(409).json({ ok: false, error: "El nombre de usuario ya está en uso" });
      }
    }

    // Construir campos a actualizar
    const fields = {};
    if (typeof nombre === "string") fields.nombre = nombre.trim();
    if (typeof apellido === "string") fields.apellido = apellido.trim();
    if (typeof usuario === "string") fields.usuario = usuario.trim();
    if (typeof contrasena === "string" && contrasena.trim()) {
      fields.contrasena = await bcrypt.hash(contrasena.trim(), 10);
    }

    // Nada que actualizar
    if (Object.keys(fields).length === 0) {
      return res.json({
        ok: true,
        user: { id: actual.id, nombre: actual.nombre, apellido: actual.apellido, usuario: actual.usuario }
      });
    }

    // UPDATE ... RETURNING *
    const [count, rows] = await Usuario.update(fields, {
      where: { id: Number(id) },
      returning: true
    });

    if (count !== 1) {
      return res.status(500).json({ ok: false, error: "No se pudo actualizar" });
    }

    const updated = rows[0];
    return res.json({
      ok: true,
      user: {
        id: updated.id,
        nombre: updated.nombre,
        apellido: updated.apellido,
        usuario: updated.usuario
      }
    });
  } catch (err) {
    console.error("Update error:", err);
    return res.status(500).json({ ok: false, error: "Error al actualizar usuario" });
  }
}

// --- DELETE /delete/:id ---
export async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    const user = await Usuario.findByPk(id);

    if (!user) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    await user.destroy();
    return res.json({ ok: true, message: "Usuario eliminado correctamente" });
  } catch (err) {
    console.error("Delete error:", err);
    return res.status(500).json({ ok: false, error: "Error al eliminar usuario" });
  }
}

// --- GET /users ---
export async function getAllUsers(req, res) {
  try {
    const users = await Usuario.findAll({
      attributes: ["id", "nombre", "apellido", "usuario", "creado_en"] // excluimos contrasena y rostro
    });

    return res.json({ ok: true, users });
  } catch (err) {
    console.error("GetAllUsers error:", err);
    return res.status(500).json({ ok: false, error: "Error al obtener usuarios" });
  }
}

// --- GET /users/:id ---
export async function getUserById(req, res) {
  try {
    const { id } = req.params;

    const user = await Usuario.findByPk(id, {
      attributes: ["id", "nombre", "apellido", "usuario", "creado_en"] // ocultamos contrasena y rostro
    });

    if (!user) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    return res.json({ ok: true, user });
  } catch (err) {
    console.error("GetUserById error:", err);
    return res.status(500).json({ ok: false, error: "Error al obtener usuario" });
  }
}
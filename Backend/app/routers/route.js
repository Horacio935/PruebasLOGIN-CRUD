// app/routers/auth.routes.js
import express from "express";
import { login, register, updateUser, deleteUser, getAllUsers, getUserById} from "../controllers/usuarios.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

export default router;

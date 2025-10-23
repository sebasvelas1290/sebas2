import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModel.js";
dotenv.config();

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "El correo ya está registrado" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = await createUser(name, email, hashedPassword, "user");
        res.status(201).json({ message: "Usuario registrado exitosamente", userId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al registrar el usuario", error: error.message });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: "Contraseña incorrecta" });
        }
        const token = jwt.sign({
            id: user.id,
            name: user.name,
            rol: user.rol
        }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ message: "Inicio de sesión exitoso", token, rol: user.rol });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al iniciar sesión", error: error.message });
    }
};
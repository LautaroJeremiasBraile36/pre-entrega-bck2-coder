import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRATION } from "../config/env.js";
import { UserDTO }  from "../dtos/user.dto.js";
import UserService  from "../services/user.service.js";

const COOKIE_OPTIONS = {
    httpOnly: true,
    maxAge: 60 * 60 * 1000
};

const buildToken = (user) =>
    jwt.sign(
        { _id: user._id, email: user.email, role: user.role, first_name: user.first_name, last_name: user.last_name },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRATION }
    );

export const register = (req, res) => {
    const { password, ...safeUser } = req.user.toObject();
    res.status(201).json({ status: "success", message: "User registered", payload: safeUser });
};

export const login = (req, res) => {
    const token = buildToken(req.user);
    res.cookie("jwt", token, COOKIE_OPTIONS).json({ status: "success", message: "Logged in" });
};

export const oauthCallback = (req, res) => {
    const token = buildToken(req.user);
    res.cookie("jwt", token, COOKIE_OPTIONS).redirect("/products");
};

export const logout = (req, res) => {
    res.clearCookie("jwt").redirect("/login");
};

export const currentUser = (req, res) => {
    res.json({ status: "success", payload: new UserDTO(req.user.toObject()) });
};

export const forgotPassword = async (req, res, next) => {
    try {
        await UserService.forgotPassword(req.body.email);
        res.json({ status: "success", message: "Si el email existe, recibirás un link en breve" });
    } catch (e) { next(e); }
};

export const resetPassword = async (req, res, next) => {
    try {
        await UserService.resetPassword(req.body.token, req.body.password);
        res.json({ status: "success", message: "Contraseña restablecida correctamente" });
    } catch (e) {
        res.status(400).json({ status: "error", message: e.message });
    }
};

import crypto from "crypto";
import UserRepository from "../repositories/user.repository.js";
import { createHash, isValidPassword } from "../utils.js";
import { sendPasswordResetEmail } from "./mail.service.js";
import { BASE_URL } from "../config/env.js";

class UserService {
    async getById(uid)      { return UserRepository.getById(uid); }
    async getByEmail(email) { return UserRepository.getByEmail(email); }

    async forgotPassword(email) {
        const user = await UserRepository.getByEmail(email);
        if (!user) return;

        const token   = crypto.randomBytes(32).toString("hex");
        const expires = Date.now() + 60 * 60 * 1000;

        await UserRepository.update(user._id, { resetToken: token, resetTokenExpires: expires });

        const link = `${BASE_URL}/reset-password?token=${token}`;
        await sendPasswordResetEmail(email, link);
    }

    async resetPassword(token, newPassword) {
        const user = await UserRepository.getByResetToken(token);
        if (!user) throw new Error("Token inválido o expirado");

        if (isValidPassword(user, newPassword))
            throw new Error("La nueva contraseña no puede ser igual a la anterior");

        await UserRepository.update(user._id, {
            password:          createHash(newPassword),
            resetToken:        null,
            resetTokenExpires: null
        });
    }
}

export default new UserService();

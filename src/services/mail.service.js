import nodemailer from "nodemailer";
import { GMAIL_USER, GMAIL_PASS } from "../config/env.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_PASS }
});

export async function sendPasswordResetEmail(toEmail, resetLink) {
    await transporter.sendMail({
        from:    `"Ecommerce" <${GMAIL_USER}>`,
        to:      toEmail,
        subject: "Recuperar contraseña",
        html: `
            <h2>Recuperación de contraseña</h2>
            <p>Hacé clic en el botón para restablecer tu contraseña. El link expira en 1 hora.</p>
            <a href="${resetLink}" style="background:#4f46e5;color:#fff;padding:12px 24px;
               border-radius:6px;text-decoration:none;display:inline-block;">
               Restablecer contraseña
            </a>
            <p style="color:#888;font-size:12px;margin-top:16px;">
               Si no solicitaste esto, ignorá este mensaje.
            </p>
        `
    });
}

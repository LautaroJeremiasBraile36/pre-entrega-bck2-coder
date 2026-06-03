import { Router } from "express";
import passport from "passport";
import { register, login, oauthCallback, logout, currentUser, forgotPassword, resetPassword } from "../controllers/sessions.controller.js";
import { passportCall } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", passportCall("register"), register);
router.post("/login",    passportCall("login"),    login);
router.get("/logout",    logout);
router.get("/current",   passportCall("jwt"),      currentUser);

router.get("/google",
    passport.authenticate("google", { session: false, scope: ["profile", "email"] })
);
router.get("/google/callback",
    passportCall("google"),
    oauthCallback
);

router.get("/github",
    passport.authenticate("github", { session: false, scope: ["user:email"] })
);
router.get("/github/callback",
    passportCall("github"),
    oauthCallback
);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password",  resetPassword);

export default router;

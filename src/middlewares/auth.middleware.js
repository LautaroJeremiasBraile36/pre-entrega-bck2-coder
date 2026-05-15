import passport from "passport";

export const passportCall = (strategy) => (req, res, next) => {
    passport.authenticate(strategy, { session: false }, (err, user, info) => {
        if (err) return next(err);
        if (!user) {
            const message = info?.message ?? (typeof info === "string" ? info : "Authentication failed");
            return res.status(401).json({ status: "error", message });
        }
        req.user = user;
        next();
    })(req, res, next);
};

export const authorization = (role) => (req, res, next) => {
    if (!req.user) return res.status(401).json({ status: "error", message: "No authenticated user" });
    if (req.user.role !== role) return res.status(403).json({ status: "error", message: "Forbidden" });
    next();
};

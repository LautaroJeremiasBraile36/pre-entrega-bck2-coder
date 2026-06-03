import express from "express";
import cookieParser from "cookie-parser";
import handlebars from "express-handlebars";
import passport from "passport";
import { __dirname } from "./utils.js";
import { PORT } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { initializePassport } from "./config/passport.config.js";
import sessionsRouter from "./routers/sessions.router.js";
import productsRouter from "./routers/products.router.js";
import cartsRouter from "./routers/carts.router.js";
import viewsRouter from "./routers/views.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(__dirname + "/public"));

app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

initializePassport();
app.use(passport.initialize());

app.use("/", viewsRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

connectDB();
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));

app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ status: "error", message: err.message });
});

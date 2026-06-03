import { Router } from "express";
import { productModel } from "../models/product.model.js";
import { passportCall } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/",         (req, res) => res.redirect("/login"));
router.get("/login",    (req, res) => res.render("login"));
router.get("/register", (req, res) => res.render("register"));

router.get("/products", passportCall("jwt"), async (req, res) => {
    try {
        const { page = 1 } = req.query;
        const result = await productModel.paginate({}, { page, limit: 10, lean: true });
        res.render("products", {
            user:        { first_name: req.user.first_name, role: req.user.role, cart: req.user.cart, isAdmin: req.user.role === "admin" },
            products:    result.docs,
            page:        result.page,
            totalPages:  result.totalPages,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevPage:    result.prevPage,
            nextPage:    result.nextPage
        });
    } catch (error) {
        res.status(500).send("Error al obtener productos");
    }
});

router.get("/create-product", passportCall("jwt"), (req, res) => {
    if (req.user.role !== "admin") return res.redirect("/products");
    res.render("create-product", {
        user: { first_name: req.user.first_name, role: req.user.role, isAdmin: true }
    });
});

router.get("/forgot-password", (req, res) => res.render("forgot-password"));
router.get("/reset-password",  (req, res) => res.render("reset-password", { token: req.query.token }));

export default router;

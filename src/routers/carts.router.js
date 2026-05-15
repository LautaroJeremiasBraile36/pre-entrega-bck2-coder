import { Router } from "express";
import { passportCall } from "../middlewares/auth.middleware.js";
import { createCart, getCartById, addProductToCart, removeProductFromCart } from "../controllers/carts.controller.js";

const router = Router();

router.post("/",                    passportCall("jwt"), createCart);
router.get("/:cid",                 getCartById);
router.post("/:cid/product/:pid",   passportCall("jwt"), addProductToCart);
router.delete("/:cid/product/:pid", passportCall("jwt"), removeProductFromCart);

export default router;

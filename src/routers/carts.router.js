import { Router } from "express";
import { passportCall, authorization } from "../middlewares/auth.middleware.js";
import { createCart, getCartById, addProductToCart, removeProductFromCart, purchaseCart } from "../controllers/carts.controller.js";

const router = Router();

router.post("/",                    passportCall("jwt"), createCart);
router.get("/:cid",                 getCartById);
router.post("/:cid/product/:pid",   passportCall("jwt"), authorization("user"), addProductToCart);
router.delete("/:cid/product/:pid", passportCall("jwt"), authorization("user"), removeProductFromCart);
router.post("/:cid/purchase",       passportCall("jwt"), authorization("user"), purchaseCart);

export default router;

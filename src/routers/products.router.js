import { Router } from "express";
import { passportCall, authorization } from "../middlewares/auth.middleware.js";
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from "../controllers/products.controller.js";

const router = Router();

router.get("/",        getProducts);
router.get("/:pid",    getProductById);
router.post("/",       passportCall("jwt"), authorization("admin"), createProduct);
router.put("/:pid",    passportCall("jwt"), authorization("admin"), updateProduct);
router.delete("/:pid", passportCall("jwt"), authorization("admin"), deleteProduct);

export default router;

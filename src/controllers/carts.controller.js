import CartService from "../services/cart.service.js";

export const createCart = async (req, res, next) => {
    try {
        res.status(201).json({ status: "success", payload: await CartService.createCart() });
    } catch (e) { next(e); }
};

export const getCartById = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await CartService.getCartById(req.params.cid) });
    } catch (e) { next(e); }
};

export const addProductToCart = async (req, res, next) => {
    try {
        const qty = parseInt(req.body.quantity) || 1;
        res.json({ status: "success", payload: await CartService.addProduct(req.params.cid, req.params.pid, qty) });
    } catch (e) { next(e); }
};

export const removeProductFromCart = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await CartService.removeProduct(req.params.cid, req.params.pid) });
    } catch (e) { next(e); }
};

export const purchaseCart = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await CartService.purchaseCart(req.params.cid, req.user.email) });
    } catch (e) { next(e); }
};

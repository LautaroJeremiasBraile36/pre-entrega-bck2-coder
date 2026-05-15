import { cartModel } from "../models/cart.model.js";
import { productModel } from "../models/product.model.js";

export const createCart = async (req, res) => {
    try {
        const cart = await cartModel.create({});
        res.status(201).json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const getCartById = async (req, res) => {
    try {
        const cart = await cartModel.findOne({ _id: req.params.cid });
        if (!cart) return res.status(404).json({ status: "error", message: "Cart not found" });
        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const addProductToCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const quantity = parseInt(req.body.quantity) || 1;

        const product = await productModel.findById(pid);
        if (!product) return res.status(404).json({ status: "error", message: "Product not found" });

        let cart = await cartModel.findOneAndUpdate(
            { _id: cid, "products.product": pid },
            { $inc: { "products.$.quantity": quantity } },
            { new: true }
        );
        if (!cart) {
            cart = await cartModel.findOneAndUpdate(
                { _id: cid },
                { $push: { products: { product: pid, quantity } } },
                { new: true }
            );
        }
        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const removeProductFromCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await cartModel.findOneAndUpdate(
            { _id: cid },
            { $pull: { products: { product: pid } } },
            { new: true }
        );
        if (!cart) return res.status(404).json({ status: "error", message: "Cart not found" });
        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

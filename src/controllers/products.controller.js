import { productModel } from "../models/product.model.js";

export const getProducts = async (req, res) => {
    try {
        const { page = 1, limit = 10, category } = req.query;
        const query = category ? { category } : {};
        const result = await productModel.paginate(query, { page, limit, lean: true });
        res.json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.pid);
        if (!product) return res.status(404).json({ status: "error", message: "Product not found" });
        res.json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const createProduct = async (req, res) => {
    try {
        const product = await productModel.create(req.body);
        res.status(201).json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const product = await productModel.findByIdAndUpdate(req.params.pid, req.body, { new: true });
        if (!product) return res.status(404).json({ status: "error", message: "Product not found" });
        res.json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const product = await productModel.findByIdAndDelete(req.params.pid);
        if (!product) return res.status(404).json({ status: "error", message: "Product not found" });
        res.json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

import ProductService from "../services/product.service.js";

export const getProducts = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, category } = req.query;
        res.json({ status: "success", payload: await ProductService.getProducts(page, limit, category) });
    } catch (e) { next(e); }
};

export const getProductById = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await ProductService.getProductById(req.params.pid) });
    } catch (e) { next(e); }
};

export const createProduct = async (req, res, next) => {
    try {
        res.status(201).json({ status: "success", payload: await ProductService.createProduct(req.body) });
    } catch (e) { next(e); }
};

export const updateProduct = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await ProductService.updateProduct(req.params.pid, req.body) });
    } catch (e) { next(e); }
};

export const deleteProduct = async (req, res, next) => {
    try {
        res.json({ status: "success", payload: await ProductService.deleteProduct(req.params.pid) });
    } catch (e) { next(e); }
};

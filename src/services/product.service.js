import ProductRepository from "../repositories/product.repository.js";

class ProductService {
    async getProducts(page = 1, limit = 10, category) {
        const query = category ? { category } : {};
        return ProductRepository.getAll(query, { page, limit, lean: true });
    }

    async getProductById(pid) {
        const product = await ProductRepository.getById(pid);
        if (!product) throw new Error("Product not found");
        return product;
    }

    async createProduct(data) {
        return ProductRepository.create(data);
    }

    async updateProduct(pid, data) {
        const product = await ProductRepository.update(pid, data);
        if (!product) throw new Error("Product not found");
        return product;
    }

    async deleteProduct(pid) {
        const product = await ProductRepository.delete(pid);
        if (!product) throw new Error("Product not found");
        return product;
    }
}

export default new ProductService();

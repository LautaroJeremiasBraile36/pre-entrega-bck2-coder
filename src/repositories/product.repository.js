import ProductDAO from "../dao/product.dao.js";

class ProductRepository {
    async getAll(query = {}, options = {}) { return ProductDAO.getAll(query, options); }
    async getById(pid)                     { return ProductDAO.getById(pid); }
    async create(data)                     { return ProductDAO.create(data); }
    async update(pid, data)                { return ProductDAO.update(pid, data); }
    async delete(pid)                      { return ProductDAO.delete(pid); }
}

export default new ProductRepository();

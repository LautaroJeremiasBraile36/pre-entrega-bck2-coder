import { productModel } from "../models/product.model.js";

class ProductDAO {
    async getAll(query, options) { return productModel.paginate(query, options); }
    async getById(pid)           { return productModel.findById(pid); }
    async create(data)           { return productModel.create(data); }
    async update(pid, data)      { return productModel.findByIdAndUpdate(pid, data, { new: true }); }
    async delete(pid)            { return productModel.findByIdAndDelete(pid); }
}

export default new ProductDAO();

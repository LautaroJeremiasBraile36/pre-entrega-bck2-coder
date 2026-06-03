import CartDAO from "../dao/cart.dao.js";

class CartRepository {
    async create()                   { return CartDAO.create(); }
    async getById(cid)               { return CartDAO.getById(cid); }
    async addProduct(cid, pid, qty)  { return CartDAO.addProduct(cid, pid, qty); }
    async removeProduct(cid, pid)    { return CartDAO.removeProduct(cid, pid); }
    async setProducts(cid, products) { return CartDAO.setProducts(cid, products); }
}

export default new CartRepository();

import { cartModel } from "../models/cart.model.js";

class CartDAO {
    async create() { return cartModel.create({}); }

    async getById(cid) { return cartModel.findOne({ _id: cid }); }

    async addProduct(cid, pid, qty) {
        let cart = await cartModel.findOneAndUpdate(
            { _id: cid, "products.product": pid },
            { $inc: { "products.$.quantity": qty } },
            { new: true }
        );
        if (!cart) cart = await cartModel.findOneAndUpdate(
            { _id: cid },
            { $push: { products: { product: pid, quantity: qty } } },
            { new: true }
        );
        return cart;
    }

    async removeProduct(cid, pid) {
        return cartModel.findOneAndUpdate(
            { _id: cid },
            { $pull: { products: { product: pid } } },
            { new: true }
        );
    }

    async setProducts(cid, products) {
        return cartModel.findByIdAndUpdate(cid, { products }, { new: true });
    }
}

export default new CartDAO();

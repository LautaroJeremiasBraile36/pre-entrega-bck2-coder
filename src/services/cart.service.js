import CartRepository    from "../repositories/cart.repository.js";
import ProductRepository from "../repositories/product.repository.js";
import TicketRepository  from "../repositories/ticket.repository.js";

class CartService {
    async createCart() { return CartRepository.create(); }

    async getCartById(cid) {
        const cart = await CartRepository.getById(cid);
        if (!cart) throw new Error("Cart not found");
        return cart;
    }

    async addProduct(cid, pid, qty = 1) {
        const product = await ProductRepository.getById(pid);
        if (!product) throw new Error("Product not found");
        return CartRepository.addProduct(cid, pid, qty);
    }

    async removeProduct(cid, pid) {
        const cart = await CartRepository.removeProduct(cid, pid);
        if (!cart) throw new Error("Cart not found");
        return cart;
    }

    async purchaseCart(cid, purchaserEmail) {
        const cart = await CartRepository.getById(cid);
        if (!cart) throw new Error("Cart not found");

        let amount = 0;
        const purchased = [];
        const failed    = [];

        for (const item of cart.products) {
            const { product, quantity } = item;
            if (product.stock >= quantity) {
                await ProductRepository.update(product._id, { stock: product.stock - quantity });
                amount += product.price * quantity;
                purchased.push(item);
            } else {
                failed.push(item);
            }
        }

        let ticket = null;
        if (purchased.length > 0) {
            ticket = await TicketRepository.create({ amount, purchaser: purchaserEmail });
        }

        await CartRepository.setProducts(
            cid,
            failed.map(i => ({ product: i.product._id, quantity: i.quantity }))
        );

        return { ticket, failedProducts: failed.map(i => i.product._id) };
    }
}

export default new CartService();

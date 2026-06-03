import { userModel } from "../models/user.model.js";

class UserDAO {
    async getById(uid)         { return userModel.findById(uid); }
    async getByEmail(email)    { return userModel.findOne({ email }); }
    async getByResetToken(tok) { return userModel.findOne({ resetToken: tok, resetTokenExpires: { $gt: Date.now() } }); }
    async create(data)         { return userModel.create(data); }
    async update(uid, data)    { return userModel.findByIdAndUpdate(uid, data, { new: true }); }
}

export default new UserDAO();

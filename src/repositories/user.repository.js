import UserDAO from "../dao/user.dao.js";

class UserRepository {
    async getById(uid)         { return UserDAO.getById(uid); }
    async getByEmail(email)    { return UserDAO.getByEmail(email); }
    async getByResetToken(tok) { return UserDAO.getByResetToken(tok); }
    async create(data)         { return UserDAO.create(data); }
    async update(uid, data)    { return UserDAO.update(uid, data); }
}

export default new UserRepository();

import TicketDAO from "../dao/ticket.dao.js";

class TicketRepository {
    async create(data) { return TicketDAO.create(data); }
    async getById(tid) { return TicketDAO.getById(tid); }
}

export default new TicketRepository();

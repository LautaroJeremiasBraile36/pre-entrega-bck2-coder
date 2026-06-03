import { ticketModel } from "../models/ticket.model.js";

class TicketDAO {
    async create(data) { return ticketModel.create(data); }
    async getById(tid) { return ticketModel.findById(tid); }
}

export default new TicketDAO();

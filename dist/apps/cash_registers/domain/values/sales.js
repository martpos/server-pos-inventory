"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.salesValue = void 0;
const uuid_1 = require("uuid");
class salesValue {
    constructor({ cash_register_status_ref, auth, cash_register_id, products, sale_status, total_articles, change, customer_id, employee_id, money_received, payment_method, sale_date, total_amount, }) {
        this.id = (0, uuid_1.v4)();
        this.sale_date = sale_date || new Date();
        this.cash_register_status_ref = cash_register_status_ref;
        this.cash_register_id = cash_register_id;
        this.money_received = money_received;
        this.total_amount = total_amount;
        this.change = change;
        this.payment_method = payment_method;
        this.customer_id = customer_id || null;
        this.employee_id = employee_id || null;
        this.products = products || [];
        this.total_articles = total_articles || 0;
        this.sale_status = sale_status || false;
        this.auth = auth;
    }
}
exports.salesValue = salesValue;

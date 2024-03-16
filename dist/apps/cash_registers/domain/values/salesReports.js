"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.salesReportsValue = void 0;
const uuid_1 = require("uuid");
class salesReportsValue {
    constructor({ auth, cash_register_id, cash_register_status_ref, sold_products, total_sales, }) {
        this.id = (0, uuid_1.v4)();
        this.date = new Date();
        this.total_sales = total_sales;
        this.sold_products = sold_products;
        this.cash_register_status_ref = cash_register_status_ref;
        this.cash_register_id = cash_register_id;
        this.auth = auth;
    }
}
exports.salesReportsValue = salesReportsValue;

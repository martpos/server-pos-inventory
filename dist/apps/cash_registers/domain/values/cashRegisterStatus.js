"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cashRegisterStatusValue = void 0;
const uuid_1 = require("uuid");
class cashRegisterStatusValue {
    constructor({ auth, cash_register_id, status, details }) {
        this.id = (0, uuid_1.v4)();
        this.ref = (0, uuid_1.v4)();
        this.status = status;
        this.details = details;
        this.auth = auth;
        this.cash_register_id = cash_register_id;
    }
}
exports.cashRegisterStatusValue = cashRegisterStatusValue;

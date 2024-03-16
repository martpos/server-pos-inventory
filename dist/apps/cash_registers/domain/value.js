"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegistersValue = void 0;
const uuid_1 = require("uuid");
class CashRegistersValue {
    constructor({ name, code, auth, authorized_persons, assigned_inventories, }) {
        this.id = (0, uuid_1.v4)();
        this.name = name;
        this.code = code;
        this.auth = { id: auth.id };
        this.authorized_persons = authorized_persons;
        this.assigned_inventories = assigned_inventories;
    }
}
exports.CashRegistersValue = CashRegistersValue;

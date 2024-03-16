"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegisters = void 0;
const mongoose_1 = require("mongoose");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const CashRegistersSchema = new mongoose_1.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    code: { type: Number },
    auth: {
        id: { type: String, required: true },
    },
    authorized_persons: {
        type: (Array),
    },
    assigned_inventories: {
        type: (Array),
    },
}, { timestamps: true });
CashRegistersSchema.plugin(mongoose_paginate_v2_1.default);
const CashRegisters = (0, mongoose_1.model)("CashRegisters", CashRegistersSchema);
exports.CashRegisters = CashRegisters;

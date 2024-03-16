"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegisterStatus = void 0;
const mongoose_1 = require("mongoose");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const CashRegisterStatusSchema = new mongoose_1.Schema({
    id: { type: String, required: true },
    ref: { type: String, required: true },
    status: {
        type: Boolean,
        default: true,
    },
    details: {
        open: {
            status: {
                type: Boolean,
                default: true,
            },
            date: {
                type: Date,
                default: Date.now(),
            },
        },
        close: {
            status: {
                type: Boolean,
                default: false,
            },
            date: {
                type: Date,
                default: null,
            },
        },
    },
    auth: {
        id: {
            type: String,
            required: true,
        },
    },
    cash_register_id: {
        type: String,
        required: true,
    },
}, { timestamps: true });
CashRegisterStatusSchema.plugin(mongoose_paginate_v2_1.default);
const CashRegisterStatus = (0, mongoose_1.model)("CashRegisterStatus", CashRegisterStatusSchema);
exports.CashRegisterStatus = CashRegisterStatus;

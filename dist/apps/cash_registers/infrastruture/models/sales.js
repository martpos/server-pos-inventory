"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sales = void 0;
const mongoose_1 = require("mongoose");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const SalesSchema = new mongoose_1.Schema({
    id: { type: String, required: true },
    total_amount: {
        type: Number,
        required: true,
    },
    money_received: {
        type: Number,
        default: 0,
    },
    change: {
        type: Number,
        default: 0,
    },
    payment_method: {
        type: String,
        required: true,
    },
    customer_id: {
        type: String,
        default: null,
    },
    employee_id: {
        type: String,
        default: null,
    },
    total_articles: {
        type: Number,
        required: true,
    },
    sale_status: {
        type: Boolean,
        required: true,
    },
    sale_date: {
        type: Date,
        default: Date.now(),
    },
    products: [
        {
            name: {
                type: String,
                required: true,
            },
            description: {
                type: String,
            },
            code: {
                type: String,
                required: true,
            },
            price: {
                type: Number,
                required: true,
            },
            inventory_id: {
                type: String,
                required: true,
            },
            folder_id: {
                type: String,
                required: true,
            },
            product_id: {
                type: String,
                required: true,
            },
        },
    ],
    cash_register_id: {
        type: String,
        required: true,
    },
    cash_register_status_ref: {
        type: String,
        required: true,
    },
    auth: {
        id: {
            type: String,
            required: true,
        },
    },
}, { timestamps: true });
SalesSchema.plugin(mongoose_paginate_v2_1.default);
const Sales = (0, mongoose_1.model)("Sales", SalesSchema);
exports.Sales = Sales;

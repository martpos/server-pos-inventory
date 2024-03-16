"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesReports = void 0;
const mongoose_1 = require("mongoose");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const SalesReportsSchema = new mongoose_1.Schema({
    id: { type: String, required: true },
    total_sales: {
        type: Number,
        required: true,
    },
    sold_products: {
        type: Number,
        required: true,
    },
    cash_register_status_ref: {
        type: String,
        required: true,
    },
    cash_register_id: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now(),
    },
    auth: {
        id: {
            type: String,
            required: true,
        },
    },
}, { timestamps: true });
SalesReportsSchema.plugin(mongoose_paginate_v2_1.default);
const SalesReports = (0, mongoose_1.model)("SalesReports", SalesReportsSchema);
exports.SalesReports = SalesReports;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const apps_1 = require("./apps");
const utilities_1 = require("./utilities");
const verify_token_1 = require("./middlewares/verify-token");
exports.app = (0, express_1.default)();
const corsJson = {
    origin: ["http://localhost:3000", "https://mart-api-system-pos.onrender.com"],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    allowedHeaders: "Content-Type,Authorization",
};
exports.app.use((0, cors_1.default)(corsJson));
exports.app.use(express_1.default.json());
exports.app.use(verify_token_1.verifyToken);
exports.app.use((0, utilities_1.baseURL)("/inventory"), apps_1.inventoryRoute);
exports.app.use((0, utilities_1.baseURL)("/folder"), apps_1.FolderRoute);
exports.app.use((0, utilities_1.baseURL)("/product"), apps_1.ProductRoute);
exports.app.use((0, utilities_1.baseURL)("/cash_register"), apps_1.CashRegistersRoute);
exports.app.use((0, utilities_1.baseURL)("/cash_register/status"), apps_1.CashRegistersStatusRoute);
exports.app.use("/", (_req, res) => {
    res.send("Mart Pos - API POS");
});

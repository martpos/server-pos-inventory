"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesUseCase = void 0;
const sales_1 = require("../domain/values/sales");
class SalesUseCase {
    constructor(sales) {
        this.sales = sales;
        this.useCreateSale = (data) => __awaiter(this, void 0, void 0, function* () {
            const value = new sales_1.salesValue(data);
            return yield this.sales.createSale(value);
        });
        this.useGetASale = (sales_id, auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.sales.getASale(sales_id, auth);
        });
        this.useGetSales = (auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.sales.getSales(auth);
        });
        this.useGetSalesACashRegister = (cash_register_id, auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.sales.getSalesACashRegister(cash_register_id, auth);
        });
        this.useGetSalesACashRegisterStatus = (cash_register_status_ref, auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.sales.getSalesACashRegisterStatus(cash_register_status_ref, auth);
        });
    }
}
exports.SalesUseCase = SalesUseCase;

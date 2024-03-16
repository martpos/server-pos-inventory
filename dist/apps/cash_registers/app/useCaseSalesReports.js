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
exports.SalesReportsUseCase = void 0;
const salesReports_1 = require("../domain/values/salesReports");
class SalesReportsUseCase {
    constructor(salesReports) {
        this.salesReports = salesReports;
        this.useCreateSaleReport = (data) => __awaiter(this, void 0, void 0, function* () {
            const value = new salesReports_1.salesReportsValue(data);
            return yield this.salesReports.createSaleReport(value);
        });
        this.useGetSalesReports = (auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.salesReports.getSalesReports(auth);
        });
        this.useGetSalesReportsACashRegisters = (cash_register_id, auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.salesReports.getSalesReportsACashRegisters(cash_register_id, auth);
        });
        this.useGetASaleReport = (sale_report_id, auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.salesReports.getASaleReport(sale_report_id, auth);
        });
    }
}
exports.SalesReportsUseCase = SalesReportsUseCase;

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
exports.CashRegistersStatusUseCase = void 0;
const cashRegisterStatus_1 = require("../domain/values/cashRegisterStatus");
class CashRegistersStatusUseCase {
    constructor(cashRegisterStatus) {
        this.cashRegisterStatus = cashRegisterStatus;
        this.UseGetCashRegistersStatus = (auth) => __awaiter(this, void 0, void 0, function* () {
            return yield this.cashRegisterStatus.getCashRegistersStatus(auth);
        });
        this.UseAGetCashRegisterStatus = (data) => __awaiter(this, void 0, void 0, function* () {
            return yield this.cashRegisterStatus.getACashRegisterStatus(data);
        });
        this.useOpenCashRegister = (data) => __awaiter(this, void 0, void 0, function* () {
            const value = new cashRegisterStatus_1.cashRegisterStatusValue(data);
            return yield this.cashRegisterStatus.openCashRegister(value);
        });
        this.useClosedCashRegister = (data) => __awaiter(this, void 0, void 0, function* () {
            return yield this.cashRegisterStatus.closedCashRegister(data);
        });
    }
}
exports.CashRegistersStatusUseCase = CashRegistersStatusUseCase;

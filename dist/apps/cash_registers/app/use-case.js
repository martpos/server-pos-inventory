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
exports.CashRegistersUseCase = void 0;
const value_1 = require("../domain/value");
class CashRegistersUseCase {
    constructor(CashRegisters) {
        this.CashRegisters = CashRegisters;
        this.useGetCashRegisters = (auth) => __awaiter(this, void 0, void 0, function* () {
            const CashRegisters = yield this.CashRegisters.getCashRegisters(auth);
            return CashRegisters;
        });
        this.useGetACashRegisters = (auth, cash_registers_id) => __awaiter(this, void 0, void 0, function* () {
            const ACashRegisters = yield this.CashRegisters.getACashRegisters(auth, cash_registers_id);
            return ACashRegisters;
        });
        this.useAssignInventories = (data, cash_registers_id) => __awaiter(this, void 0, void 0, function* () {
            const assignInventories = yield this.CashRegisters.assignInventories(data, cash_registers_id);
            return assignInventories;
        });
        this.useRemoveInventories = (data, cash_registers_id) => __awaiter(this, void 0, void 0, function* () {
            const assignInventories = yield this.CashRegisters.removeInventories(data, cash_registers_id);
            return assignInventories;
        });
        this.useCreateCashRegisters = (data) => __awaiter(this, void 0, void 0, function* () {
            const value = new value_1.CashRegistersValue(data);
            const CashRegistersCreated = yield this.CashRegisters.createCashRegisters(value);
            return CashRegistersCreated;
        });
        this.useUpdateCashRegisters = (data, cash_registers_id) => __awaiter(this, void 0, void 0, function* () {
            const updateCashRegisters = yield this.CashRegisters.updateCashRegisters(data, cash_registers_id);
            return updateCashRegisters;
        });
        this.useDeleteCashRegisters = (cash_registers_id) => __awaiter(this, void 0, void 0, function* () {
            const updateCashRegisters = yield this.CashRegisters.deleteCashRegisters(cash_registers_id);
            return updateCashRegisters;
        });
    }
}
exports.CashRegistersUseCase = CashRegistersUseCase;

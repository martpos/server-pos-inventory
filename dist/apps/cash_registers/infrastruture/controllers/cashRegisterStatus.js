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
exports.CashRegisterStatusController = void 0;
class CashRegisterStatusController {
    constructor(useCase) {
        this.useCase = useCase;
        this.getCashRegistersStatus = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const data = req.body;
            const cashRegistersStatus = yield this.useCase.UseGetCashRegistersStatus(data);
            return res.json(cashRegistersStatus);
        });
        this.getACashRegisterStatus = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const data = req.body;
            const aCashRegisterStatus = yield this.useCase.UseAGetCashRegisterStatus(data);
            return res.json(aCashRegisterStatus);
        });
        this.openCashRegister = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const data = req.body;
            const open = yield this.useCase.useOpenCashRegister(data);
            return res.json(open);
        });
        this.closedCashRegister = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const data = req.body;
            const close = yield this.useCase.useClosedCashRegister(data);
            return res.json(close);
        });
    }
}
exports.CashRegisterStatusController = CashRegisterStatusController;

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
exports.CashRegisterController = void 0;
class CashRegisterController {
    constructor(useCase) {
        this.useCase = useCase;
        this.assignInventories = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const box = yield this.useCase.useAssignInventories(req.body.assign, req.body.cash_registers_id);
            return res.json(box);
        });
        this.removeInventories = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const box = yield this.useCase.useRemoveInventories(req.body.assign, req.body.cash_registers_id);
            return res.json(box);
        });
        this.getCashRegisters = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const boxes = yield this.useCase.useGetCashRegisters({
                id: req.params.auth,
            });
            return res.json({
                status: 204,
                boxes,
            });
        });
        this.getACashRegisters = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const box = yield this.useCase.useGetACashRegisters({ id: req.params.auth }, req.params.cash_registers_id);
            return res.json(box);
        });
        this.createCashRegisters = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.useCase.useCreateCashRegisters(req.body);
            return res.json({
                status: 200,
                message: "Cash register was successfully created",
            });
        });
        this.updateCashRegisters = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.useCase.useUpdateCashRegisters(req.body, req.body.cash_registers_id);
            return res.json({
                status: 200,
                message: "Cash register updated successfully",
            });
        });
        this.deleteCashRegisters = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.useCase.useDeleteCashRegisters(req.params.cash_registers_id);
            return res.json({
                status: 200,
                message: "Cash register delete successfully",
            });
        });
    }
}
exports.CashRegisterController = CashRegisterController;

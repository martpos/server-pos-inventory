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
exports.CashRegisterStatusMongoRepository = void 0;
const cashRegisterStatus_1 = require("../models/cashRegisterStatus");
class CashRegisterStatusMongoRepository {
    getCashRegistersStatus(data) {
        var _a, _b, _c, _d;
        return __awaiter(this, void 0, void 0, function* () {
            if (data.auth.id === undefined) {
                return {
                    status: 404,
                    auth: {
                        id: "required",
                    },
                    message: "Properties required",
                };
            }
            const cashRegistersStatus = yield cashRegisterStatus_1.CashRegisterStatus.paginate({
                "auth.id": data.auth.id,
                cash_register_id: data.cash_register_id,
            }, {
                page: (_b = (_a = data.paginate) === null || _a === void 0 ? void 0 : _a.page) !== null && _b !== void 0 ? _b : 1,
                limit: (_d = (_c = data.paginate) === null || _c === void 0 ? void 0 : _c.limit) !== null && _d !== void 0 ? _d : 10,
            });
            return cashRegistersStatus;
        });
    }
    getACashRegisterStatus(data) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            if (data.auth.id === undefined || data.cash_register_id === undefined) {
                return {
                    status: 404,
                    auth: {
                        id: (_a = data.auth.id) !== null && _a !== void 0 ? _a : "required",
                    },
                    cash_register_id: (_b = data.cash_register_id) !== null && _b !== void 0 ? _b : "required",
                    message: "Properties required",
                };
            }
            const aCashRegisterStatus = yield cashRegisterStatus_1.CashRegisterStatus.findOne({
                status: true,
                cash_register_id: data.cash_register_id,
                "auth.id": data.auth.id,
            });
            return aCashRegisterStatus;
        });
    }
    openCashRegister(data) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            if (data.auth.id === undefined || data.cash_register_id === undefined) {
                return {
                    status: 404,
                    auth: {
                        id: (_a = data.auth.id) !== null && _a !== void 0 ? _a : "required",
                    },
                    cash_register_id: (_b = data.cash_register_id) !== null && _b !== void 0 ? _b : "required",
                    message: "Properties required",
                };
            }
            const open = yield cashRegisterStatus_1.CashRegisterStatus.create(data);
            return {
                status: 200,
                open,
            };
        });
    }
    closedCashRegister(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const close = yield cashRegisterStatus_1.CashRegisterStatus.findOneAndUpdate({
                status: true,
                cash_register_id: data.cash_register_id,
                "auth.id": data.auth.id,
            }, {
                status: false,
                $set: {
                    "details.close": {
                        status: true,
                        date: Date.now(),
                    },
                },
            }, { new: true });
            return {
                status: 200,
                close,
            };
        });
    }
}
exports.CashRegisterStatusMongoRepository = CashRegisterStatusMongoRepository;

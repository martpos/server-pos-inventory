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
exports.MongoRepository = void 0;
const cash_registers_1 = require("../models/cash_registers");
class MongoRepository {
    assignInventories(data, cash_registers_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const box = yield cash_registers_1.CashRegisters.findOne({ id: cash_registers_id });
            if (!box) {
                return { status: 404, message: "Cash register not found" };
            }
            for (const newInventory of data) {
                const existingInventoryIndex = box.assigned_inventories.findIndex((existingInventory) => existingInventory.inventory_id === newInventory.inventory_id);
                if (existingInventoryIndex !== -1) {
                    box.assigned_inventories[existingInventoryIndex] = newInventory;
                    yield box.save();
                    return {
                        status: 200,
                        message: "Inventory was updated",
                    };
                }
                else {
                    box.assigned_inventories.push(newInventory);
                    yield box.save();
                    return {
                        status: 200,
                        message: "New inventory added",
                    };
                }
            }
        });
    }
    removeInventories(data, cash_registers_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const box = yield cash_registers_1.CashRegisters.findOne({ id: cash_registers_id });
            if (!box) {
                return { status: 404, message: "Cash register not found" };
            }
            let inventoryRemoved = false;
            for (const removedInventory of data) {
                const existingInventoryIndex = box.assigned_inventories.findIndex((existingInventory) => existingInventory.inventory_id === removedInventory.inventory_id);
                if (existingInventoryIndex !== -1) {
                    box.assigned_inventories.splice(existingInventoryIndex, 1);
                    inventoryRemoved = true;
                }
            }
            if (inventoryRemoved) {
                yield box.save();
            }
            return {
                status: 200,
                message: inventoryRemoved
                    ? "Inventories removed successfully"
                    : "No inventories were removed",
            };
        });
    }
    getCashRegisters(auth) {
        return __awaiter(this, void 0, void 0, function* () {
            const boxes = yield cash_registers_1.CashRegisters.paginate({ "auth.id": auth.id });
            return boxes;
        });
    }
    getACashRegisters(auth, cash_registers_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const CashRegister = yield cash_registers_1.CashRegisters.findOne({
                "auth.id": auth.id,
                id: cash_registers_id,
            });
            if (CashRegister === null) {
                return {
                    status: 401,
                    box: null,
                    message: "Something went wrong! You probably don't have the necessary permissions to view this cash register or this cash register has been deleted",
                };
            }
            return {
                status: 204,
                box: CashRegister,
            };
        });
    }
    createCashRegisters(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const NewCashRegister = yield cash_registers_1.CashRegisters.create(data);
            return NewCashRegister;
        });
    }
    updateCashRegisters(data, cash_registers_id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield cash_registers_1.CashRegisters.findOneAndUpdate({ id: cash_registers_id }, data);
        });
    }
    deleteCashRegisters(cash_registers_id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield cash_registers_1.CashRegisters.findOneAndDelete({ id: cash_registers_id });
        });
    }
}
exports.MongoRepository = MongoRepository;

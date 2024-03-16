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
exports.InventoryUseCase = void 0;
const value_1 = require("../domain/value");
class InventoryUseCase {
    constructor(Inventory) {
        this.Inventory = Inventory;
        this.useGetInventories = (create_by, paginate) => __awaiter(this, void 0, void 0, function* () {
            const invCreated = yield this.Inventory.getInventories(create_by, {
                page: paginate.page,
            });
            return invCreated;
        });
        this.useGetAInventory = (inventory_id, create_by) => __awaiter(this, void 0, void 0, function* () {
            const invCreated = yield this.Inventory.getAInventory(inventory_id, create_by);
            return invCreated;
        });
        this.useSearchInventories = (query, create_by) => __awaiter(this, void 0, void 0, function* () {
            const search = yield this.Inventory.searchInventories(query, create_by);
            return search;
        });
        this.useCreateInventory = (data) => __awaiter(this, void 0, void 0, function* () {
            const invValue = new value_1.InventoryValue(data);
            const invCreated = yield this.Inventory.createInventory(invValue);
            return invCreated;
        });
        this.useUpdateInventory = (data, inventory_id) => __awaiter(this, void 0, void 0, function* () {
            const invCreated = yield this.Inventory.updateInventory(data, inventory_id);
            return invCreated;
        });
        this.useDeleteInventory = (inventory_id) => __awaiter(this, void 0, void 0, function* () {
            const invCreated = yield this.Inventory.deleteInventory(inventory_id);
            return invCreated;
        });
    }
}
exports.InventoryUseCase = InventoryUseCase;

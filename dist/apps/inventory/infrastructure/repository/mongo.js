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
const inventory_1 = require("../models/inventory");
class MongoRepository {
    searchInventories(query, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const results = yield inventory_1.Inventory.find({
                create_by,
                $or: [
                    { uuid: { $regex: query, $options: "i" } },
                    { name: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                ],
            });
            return results;
        });
    }
    getAInventory(uuid, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventory = yield inventory_1.Inventory.findOne({ uuid });
            if ((inventory === null || inventory === void 0 ? void 0 : inventory.create_by) !== create_by) {
                return {
                    status: 401,
                    message: "Unauthorized access",
                    inventory: null,
                };
            }
            return {
                inventory,
                status: 204,
                message: "Complete search inventory.",
            };
        });
    }
    getInventories(create_by, paginate) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventory = yield inventory_1.Inventory.paginate({ create_by }, { page: paginate.page, limit: paginate.limit });
            return inventory;
        });
    }
    createInventory(Inventory) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventory = yield inventory_1.Inventory.create(Inventory);
            return inventory;
        });
    }
    updateInventory(Inventory, uuid) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventory = yield inventory_1.Inventory.findOneAndUpdate({ uuid: uuid }, Inventory, { new: true });
            return inventory;
        });
    }
    deleteInventory(uuid) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventory = yield inventory_1.Inventory.findOneAndDelete({ uuid }, { new: true });
            return inventory;
        });
    }
}
exports.MongoRepository = MongoRepository;

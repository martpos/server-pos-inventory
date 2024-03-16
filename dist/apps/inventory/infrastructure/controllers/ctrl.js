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
exports.InventoryController = void 0;
class InventoryController {
    constructor(useCase) {
        this.useCase = useCase;
        this.getInventories = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params, query } = req;
            const Inventory = yield this.useCase.useGetInventories(params.create_by, {
                page: Number(query.page),
            });
            return res.json({
                status: 204,
                message: "Complete search inventory.",
                Inventory,
            });
        });
        this.getAInventory = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetAInventory(params.inventory_id, params.create_by);
            return res.json(Inventory);
        });
        this.searchInventories = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchInventories(String(query.search), String(params.create_by));
            return res.json(results);
        });
        this.createInventory = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useCreateInventory(body);
            return res.json({
                status: 204,
                message: "New Inventory was created successfully",
                Inventory,
            });
        });
        this.updateInventory = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.useCase.useUpdateInventory(body, body.inventory_id);
            return res.json({
                status: 204,
                message: "Inventory has been updated",
            });
        });
        this.deleteInventory = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useDeleteInventory(params.inventory_id);
            return res.json(Inventory);
        });
    }
}
exports.InventoryController = InventoryController;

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
            var _a;
            const { query } = req;
            const inventory = yield this.useCase.useGetInventories((_a = req.user) === null || _a === void 0 ? void 0 : _a.id, {
                page: Number(query.page),
                limit: Number(query.limit),
            });
            return res.json({
                status: 204,
                message: "Complete search inventory.",
                inventory,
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
        this.createInventory = (req, res) => __awaiter(this, void 0, void 0, function* () {
            var _b;
            try {
                const inventory = yield this.useCase.useCreateInventory(Object.assign(Object.assign({}, req.body), { create_by: (_b = req.user) === null || _b === void 0 ? void 0 : _b.id }));
                return res.status(201).json({
                    code: 201,
                    message: "Inventory created successfully",
                    inventory,
                });
            }
            catch (error) {
                return res.status(400).json({
                    code: 400,
                    type: "inventory",
                    message: `${error.errors.name.path} is required`,
                });
            }
        });
        this.updateInventory = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const inventory = yield this.useCase.useUpdateInventory(body, body.inventory_id);
            return res.json({
                status: 204,
                message: "Inventory has been updated",
                inventory,
            });
        });
        this.deleteInventory = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const inventory = yield this.useCase.useDeleteInventory(params.inventory_id);
            return res.json({
                status: 204,
                message: "Inventory has been deleted",
                inventory,
            });
        });
    }
}
exports.InventoryController = InventoryController;

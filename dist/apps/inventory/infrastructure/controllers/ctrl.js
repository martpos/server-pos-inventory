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
const utilities_1 = require("../../../../utilities");
class InventoryController {
    constructor(useCase) {
        this.useCase = useCase;
        this.getInventories = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { query, user } = req;
            const inventory = yield this.useCase.useGetInventories(user === null || user === void 0 ? void 0 : user.id, {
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
            const { params, user } = req;
            if (params.id === undefined) {
                return res.status(403).json({
                    code: 403,
                    message: "Inventory ID is required",
                    inventory: null,
                });
            }
            const inventory = yield this.useCase.useGetAInventory(params.id);
            if (inventory === null) {
                return res.status(404).json({
                    code: 404,
                    message: "Inventory not found",
                    inventory: null,
                });
            }
            if ((inventory === null || inventory === void 0 ? void 0 : inventory.create_by) !== (user === null || user === void 0 ? void 0 : user.id)) {
                return res.status(401).json({
                    code: 401,
                    message: "Unauthorized access this inventory",
                    inventory: null,
                });
            }
            return res.status(200).json({
                code: 200,
                message: "Inventory was obtained correctly",
                inventory,
            });
        });
        this.searchInventories = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchInventories(String(query.search), String(params.create_by));
            return res.json(results);
        });
        this.createInventory = (req, res) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            try {
                const inventory = yield this.useCase.useCreateInventory({
                    name: (0, utilities_1.capitalizeFirstLetter)(req.body.name),
                    description: req.body.description || null,
                    create_by: (_a = req.user) === null || _a === void 0 ? void 0 : _a.id,
                });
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
        this.updateInventory = ({ body, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const inventory = yield this.useCase.useUpdateInventory({
                name: (0, utilities_1.capitalizeFirstLetter)(body.name),
                description: body.description,
                create_by: body.create_by,
            }, params.id);
            return res.json({
                code: 200,
                message: "Inventory has been updated",
                inventory,
            });
        });
        this.deleteInventory = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const inventory = yield this.useCase.useDeleteInventory(params.id);
            return res.json({
                code: 200,
                message: "Inventory has been deleted",
                inventory,
            });
        });
    }
}
exports.InventoryController = InventoryController;

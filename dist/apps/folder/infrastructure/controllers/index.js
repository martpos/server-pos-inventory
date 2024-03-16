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
exports.FolderController = void 0;
class FolderController {
    constructor(useCase) {
        this.useCase = useCase;
        this.getFolders = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetFolders(params.create_by);
            return res.json(Inventory);
        });
        this.getAFolder = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetAFolder(params.folder_id, params.create_by);
            return res.json(Inventory);
        });
        this.getInventoryFolders = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params, query } = req;
            const Inventory = yield this.useCase.useGetInventoryFolders(params.inventory_id, params.create_by, {
                page: Number(query.page),
            });
            return res.json(Inventory);
        });
        this.getForAnInventoryFolder = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetForAnInventoryFolder(params.folder_uuid, params.create_by, params.inventory_id);
            return res.json(Inventory);
        });
        this.searchInventoryFolders = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchInventoryFolders(String(query.search), String(params.create_by), String(params.inventory_id));
            return res.json(results);
        });
        this.searchFolders = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchFolders(String(query.search), String(params.create_by));
            return res.json(results);
        });
        this.createFolder = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useCreate(body);
            return res.json(Inventory);
        });
        this.updateFolder = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useUpdate(body, body.folder_id);
            return res.json(Inventory);
        });
        this.deleteFolder = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useDelete(params.folder_id);
            return res.json(Inventory);
        });
        this.deleteInventoryFolder = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const data = yield this.useCase.useDeleteInventoryFolders(params.inventory_id, params.create_by);
            return res.json(data);
        });
    }
}
exports.FolderController = FolderController;

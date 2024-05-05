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
const utilities_1 = require("../../../../utilities");
class FolderController {
    constructor(useCase) {
        this.useCase = useCase;
        this.getFolders = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetFolders(params.create_by);
            return res.json(Inventory);
        });
        this.getAFolder = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params, user } = req;
            const folder = yield this.useCase.useGetAFolder(params.folder_id, user === null || user === void 0 ? void 0 : user.id);
            if (folder === null) {
                return res.status(404).json({
                    code: 404,
                    message: "Folder Not Found",
                    folder: null,
                });
            }
            if ((folder === null || folder === void 0 ? void 0 : folder.create_by) !== (user === null || user === void 0 ? void 0 : user.id)) {
                return res.status(401).json({
                    code: 401,
                    message: "Cannot view the contents of a private inventory",
                    folder: null,
                });
            }
            return res.status(200).json({
                code: 200,
                message: "Found folder",
                folder,
            });
        });
        this.getInventoryFolders = (req, res) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            const { params, query, user } = req;
            const folders = yield this.useCase.useGetInventoryFolders(params.inventory_id, {
                page: Number(query.page),
                limit: Number(query.limit),
            });
            if (folders.totalDocs === 0) {
                return res.status(200).json({
                    code: 200,
                    message: "No Folders Created",
                    folders,
                });
            }
            if (((_a = folders === null || folders === void 0 ? void 0 : folders.docs[0]) === null || _a === void 0 ? void 0 : _a.create_by) !== (user === null || user === void 0 ? void 0 : user.id)) {
                return res.status(401).json({
                    code: 401,
                    message: "Cannot view the contents of a private inventory",
                    folders: null,
                });
            }
            return res.json({
                code: 200,
                message: `Inventory folders ${params.inventory_id}`,
                folders,
            });
        });
        this.getForAnInventoryFolder = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Inventory = yield this.useCase.useGetForAnInventoryFolder(params.folder_uuid, params.create_by, params.inventory_id);
            return res.json(Inventory);
        });
        this.searchInventoryFolders = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { query, params, user } = req;
            const folders = yield this.useCase.useSearchInventoryFolders(String(query.search), user === null || user === void 0 ? void 0 : user.id, params.inventory_id);
            return res.json({
                code: 200,
                message: "Result was successfully",
                folders,
            });
        });
        this.searchFolders = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchFolders(String(query.search), String(params.create_by));
            return res.json(results);
        });
        this.createFolder = ({ body, user }, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const folder = yield this.useCase.useCreate({
                    name: (0, utilities_1.capitalizeFirstLetter)(body.name),
                    description: body.description || null,
                    inventory_id: body.inventory_id,
                    create_by: user === null || user === void 0 ? void 0 : user.id,
                });
                return res.status(201).json({
                    code: 201,
                    message: "Folder created successfully",
                    folder,
                });
            }
            catch (error) {
                return res.status(400).json({
                    code: 400,
                    type: "folder",
                    message: `${error.errors.name.path} is required`,
                });
            }
        });
        this.updateFolder = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useUpdate(body, body.folder_id);
            return res.json(Inventory);
        });
        this.deleteFolder = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const Inventory = yield this.useCase.useDelete(params.folder_id);
            return res.json(Inventory);
        });
        this.deleteInventoryFolder = ({ params, user }, res) => __awaiter(this, void 0, void 0, function* () {
            const folders = yield this.useCase.useDeleteInventoryFolders(params.inventory_id, user === null || user === void 0 ? void 0 : user.id);
            return res.json({
                code: 200,
                message: `${folders.deletedCount} folders were deleted`,
                folders,
            });
        });
    }
}
exports.FolderController = FolderController;

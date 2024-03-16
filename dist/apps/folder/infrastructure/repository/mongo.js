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
const folder_schema_1 = require("../models/folder.schema");
const Unauthorized = {
    status: 401,
    message: "Unauthorized access",
};
class MongoRepository {
    getFolders(create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield folder_schema_1.FolderModel.paginate({ create_by });
        });
    }
    getInventoryFolders(inventory_id, create_by, paginate) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const folders = yield folder_schema_1.FolderModel.paginate({ inventory_id }, { page: paginate.page });
            if (folders.docs.length === 0) {
                return folders;
            }
            if (((_a = folders.docs[0]) === null || _a === void 0 ? void 0 : _a.create_by) !== create_by)
                return Unauthorized;
            return folders;
        });
    }
    getAFolder(folder_uuid, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const folder = yield folder_schema_1.FolderModel.findOne({ uuid: folder_uuid });
            if (folder === null) {
                return {
                    status: 404,
                    folder: null,
                    message: "Folder Not Found",
                };
            }
            if ((folder === null || folder === void 0 ? void 0 : folder.create_by) !== create_by)
                return Unauthorized;
            return folder;
        });
    }
    getForAnInventoryFolder(folder_uuid, create_by, inventory_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const folder = yield folder_schema_1.FolderModel.findOne({
                uuid: folder_uuid,
                inventory_id,
            });
            if ((folder === null || folder === void 0 ? void 0 : folder.create_by) !== create_by)
                return Unauthorized;
            return folder;
        });
    }
    searchFolders(query, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const results = yield folder_schema_1.FolderModel.find({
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
    searchInventoryFolders(query, create_by, inventory_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const results = yield folder_schema_1.FolderModel.find({
                create_by,
                inventory_id,
                $or: [
                    { name: { $regex: query, $options: "i" } },
                    { uuid: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                ],
            });
            return results;
        });
    }
    createFolder(folderData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield folder_schema_1.FolderModel.create(folderData);
        });
    }
    updateFolder(folderData, folder_uuid) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield folder_schema_1.FolderModel.findOneAndUpdate({ uuid: folder_uuid }, folderData);
        });
    }
    deleteFolder(folder_uuid) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield folder_schema_1.FolderModel.findOneAndDelete({ uuid: folder_uuid });
            return res;
        });
    }
    deleteInventoryFolders(inventory_id, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const product = yield folder_schema_1.FolderModel.findOne({ inventory_id });
            const res = yield folder_schema_1.FolderModel.deleteMany({ inventory_id });
            if (product === null)
                return res;
            if ((product === null || product === void 0 ? void 0 : product.create_by) !== create_by)
                return Unauthorized;
            return res;
        });
    }
}
exports.MongoRepository = MongoRepository;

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
const product_schema_1 = require("../models/product.schema");
const Unauthorized = {
    message: "Unauthorized access",
};
class MongoRepository {
    getProducts(create_by, paginate) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield product_schema_1.ProductModel.paginate({ create_by }, { page: paginate.page });
        });
    }
    getProductsFromInventories(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const inventoryIds = data.map((item) => item.inventory_id);
            const res = yield product_schema_1.ProductModel.paginate({
                inventory_id: { $in: inventoryIds },
            }, { limit: 100 });
            return res;
        });
    }
    getInventoryProducts(create_by, inventory_id, paginate) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const products = yield product_schema_1.ProductModel.paginate({ inventory_id }, { page: paginate.page });
            if (products.docs.length === 0) {
                return products;
            }
            if (((_a = products.docs[0]) === null || _a === void 0 ? void 0 : _a.create_by) !== create_by)
                return Unauthorized;
            return products;
        });
    }
    getFolderProducts(folder_uuid, create_by, paginate) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const products = yield product_schema_1.ProductModel.paginate({ folder_id: folder_uuid }, { page: paginate.page });
            if (products.docs.length === 0) {
                return products;
            }
            if (((_a = products.docs[0]) === null || _a === void 0 ? void 0 : _a.create_by) !== create_by)
                return Unauthorized;
            return products;
        });
    }
    getAProduct(product_uuid, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const products = yield product_schema_1.ProductModel.findOne({
                uuid: product_uuid,
                create_by,
            });
            if ((products === null || products === void 0 ? void 0 : products.create_by) !== create_by)
                return Unauthorized;
            return products;
        });
    }
    searchProducts(query, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
            const results = yield product_schema_1.ProductModel.find({
                create_by,
                $or: [
                    { uuid: { $regex: query, $options: "i" } },
                    { name: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                    { code: { $regex: query, $options: "i" } },
                    { category: { $regex: query, $options: "i" } },
                    { taxes: { $regex: query, $options: "i" } },
                    { quantity },
                ],
            });
            return results;
        });
    }
    searchFolderProducts(query, create_by, folder_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
            const results = yield product_schema_1.ProductModel.find({
                create_by,
                folder_id,
                $or: [
                    { uuid: { $regex: query, $options: "i" } },
                    { name: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                    { code: { $regex: query, $options: "i" } },
                    { category: { $regex: query, $options: "i" } },
                    { taxes: { $regex: query, $options: "i" } },
                    { quantity },
                ],
            });
            return results;
        });
    }
    searchInventoryProducts(query, create_by, inventory_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
            const results = yield product_schema_1.ProductModel.find({
                create_by,
                inventory_id,
                $or: [
                    { uuid: { $regex: query, $options: "i" } },
                    { name: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                    { code: { $regex: query, $options: "i" } },
                    { category: { $regex: query, $options: "i" } },
                    { taxes: { $regex: query, $options: "i" } },
                    { quantity },
                ],
            });
            return results;
        });
    }
    createProduct(productData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield product_schema_1.ProductModel.create(productData);
        });
    }
    updateProduct(productData, product_id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield product_schema_1.ProductModel.findOneAndUpdate({ uuid: product_id }, productData);
        });
    }
    deleteProduct(product_uuid) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield product_schema_1.ProductModel.findOneAndDelete({ uuid: product_uuid });
        });
    }
    deleteFolderProduct(folder_uuid, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const product = yield product_schema_1.ProductModel.findOne({ folder_id: folder_uuid });
            const res = yield product_schema_1.ProductModel.deleteMany({ folder_id: folder_uuid });
            if (product === null)
                return res;
            if ((product === null || product === void 0 ? void 0 : product.create_by) !== create_by)
                return Unauthorized;
            return res;
        });
    }
    deleteInventoryProduct(inventory_id, create_by) {
        return __awaiter(this, void 0, void 0, function* () {
            const product = yield product_schema_1.ProductModel.findOne({ inventory_id });
            const res = yield product_schema_1.ProductModel.deleteMany({ inventory_id });
            if (product === null)
                return res;
            if ((product === null || product === void 0 ? void 0 : product.create_by) !== create_by)
                return Unauthorized;
            return res;
        });
    }
}
exports.MongoRepository = MongoRepository;

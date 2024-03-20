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
exports.ProductUseCase = void 0;
const value_1 = require("../domain/value");
class ProductUseCase {
    constructor(Products) {
        this.Products = Products;
        this.useGetProducts = (create_by, paginate) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.getProducts(create_by, (paginate = { page: paginate.page }));
        });
        this.useGetAProduct = (product_id, create_by) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.getAProduct(product_id, create_by);
        });
        this.useGetProductsFromInventories = (data) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.getProductsFromInventories(data);
        });
        this.useGetInventoryProducts = (create_by, inventory_id, paginate) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.getInventoryProducts(create_by, inventory_id, (paginate = { page: paginate.page }));
        });
        this.useGetFolderProducts = (folder_id, create_by, paginate) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.getFolderProducts(folder_id, create_by, (paginate = { page: paginate.page }));
        });
        this.useSearchFolderProducts = (query, create_by, folder_id) => __awaiter(this, void 0, void 0, function* () {
            const search = yield this.Products.searchFolderProducts(query, create_by, folder_id);
            return search;
        });
        this.useSearchInventoryProducts = (query, create_by, inventory_id) => __awaiter(this, void 0, void 0, function* () {
            const search = yield this.Products.searchInventoryProducts(query, create_by, inventory_id);
            return search;
        });
        this.useSearchProducts = (query, create_by) => __awaiter(this, void 0, void 0, function* () {
            const search = yield this.Products.searchProducts(query, create_by);
            return search;
        });
        this.useCreateProduct = (productData) => __awaiter(this, void 0, void 0, function* () {
            const data = new value_1.ProductValue(productData);
            return yield this.Products.createProduct(data);
        });
        this.useUpdateProduct = (productData, product_id) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.updateProduct(productData, product_id);
        });
        this.useDeleteProduct = (product_id) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.deleteProduct(product_id);
        });
        this.useDeleteFolderProduct = (folder_id, create_by) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.deleteFolderProduct(folder_id, create_by);
        });
        this.useDeleteInventoryProduct = (inventory_id, create_by) => __awaiter(this, void 0, void 0, function* () {
            return yield this.Products.deleteInventoryProduct(inventory_id, create_by);
        });
    }
}
exports.ProductUseCase = ProductUseCase;

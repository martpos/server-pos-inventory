"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRoute = void 0;
const express_1 = require("express");
const mongo_1 = require("../repository/mongo");
const useCase_1 = require("../../app/useCase");
const controllers_1 = require("../controllers");
exports.ProductRoute = (0, express_1.Router)();
const MongoFolderRepository = new mongo_1.MongoRepository();
const folderUseCase = new useCase_1.ProductUseCase(MongoFolderRepository);
const { getAProduct, getFolderProducts, getInventoryProducts, getProducts, searchProducts, searchFolderProducts, searchInventoryProducts, createProduct, updateProduct, deleteProduct, deleteFolderProduct, deleteInventoryProduct, getProductsFromInventories, } = new controllers_1.ProductControllers(folderUseCase);
const c = "create_by";
const i = "inventory_id";
const f = "folder_id";
const p = "product_id";
exports.ProductRoute.get(`/get/products/:${c}`, getProducts); // query - page
exports.ProductRoute.get(`/get/aProduct/:${c}/:${p}`, getAProduct);
exports.ProductRoute.get(`/get/folderProducts/:${c}/:${f}`, getFolderProducts); // query - page
exports.ProductRoute.get(`/get/inventoryProducts/:${c}/:${i}`, getInventoryProducts); // query - page
exports.ProductRoute.get(`/search/folderProducts/:${c}/:${f}`, searchFolderProducts); // query - search
exports.ProductRoute.get(`/search/inventoryProducts/:${c}/:${i}`, searchInventoryProducts); // query - search
exports.ProductRoute.get(`/search/products/:${c}`, searchProducts); // query - search
exports.ProductRoute.post("/createProduct", createProduct);
exports.ProductRoute.post("/getProductsFromInventories", getProductsFromInventories);
exports.ProductRoute.put("/updateProduct", updateProduct);
exports.ProductRoute.delete("/product/:product_id", deleteProduct);
exports.ProductRoute.delete(`/folderProducts/:${c}/:${f}`, deleteFolderProduct);
exports.ProductRoute.delete(`/inventoryProducts/:${c}/:${i}`, deleteInventoryProduct);

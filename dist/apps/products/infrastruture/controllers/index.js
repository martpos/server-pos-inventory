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
exports.ProductControllers = void 0;
class ProductControllers {
    constructor(useCase) {
        this.useCase = useCase;
        this.getProducts = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params, query } = req;
            const Products = yield this.useCase.useGetProducts(params.create_by, {
                page: Number(query.page),
            });
            return res.json(Products);
        });
        this.getProductsFromInventories = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const Products = yield this.useCase.useGetProductsFromInventories(req.body.data);
            return res.json(Products);
        });
        this.getAProduct = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { params } = req;
            const Products = yield this.useCase.useGetAProduct(params.product_id, params.create_by);
            return res.json(Products);
        });
        this.getFolderProducts = (req, res) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            const { params, query, user } = req;
            const products = yield this.useCase.useGetFolderProducts(params.folder_id, user === null || user === void 0 ? void 0 : user.id, {
                page: Number(query.page),
                limit: Number(query.limit),
            });
            if (products.docs.length === 0) {
                return res.status(200).json({
                    code: 200,
                    message: "No Products Created",
                    products,
                });
            }
            if (((_a = products.docs[0]) === null || _a === void 0 ? void 0 : _a.create_by) !== (user === null || user === void 0 ? void 0 : user.id)) {
                return res.status(401).json({
                    code: 401,
                    message: "Cannot view the contents of a private inventory",
                    products: null,
                });
            }
            return res.json({
                code: 200,
                message: `Folder products ${params.folder_id}`,
                products,
            });
        });
        this.getInventoryProducts = (req, res) => __awaiter(this, void 0, void 0, function* () {
            var _b;
            const { params, query, user } = req;
            const products = yield this.useCase.useGetInventoryProducts(params.create_by, params.inventory_id, {
                page: Number(query.page),
                limit: Number(query.limit),
            });
            if (products.docs.length === 0) {
                return res.status(200).json({
                    code: 200,
                    message: "No Products Created",
                    products,
                });
            }
            if (((_b = products.docs[0]) === null || _b === void 0 ? void 0 : _b.create_by) !== (user === null || user === void 0 ? void 0 : user.id)) {
                return res.status(401).json({
                    code: 401,
                    message: "Cannot view the contents of a private inventory",
                    products: null,
                });
            }
            return res.json({
                code: 200,
                message: `Inventory products ${params.inventory_id}`,
                products,
            });
        });
        this.searchFolderProducts = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchFolderProducts(String(query.search), String(params.create_by), String(params.folder_id));
            return res.json(results);
        });
        this.searchInventoryProducts = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchInventoryProducts(String(query.search), String(params.create_by), String(params.inventory_id));
            return res.json(results);
        });
        this.searchProducts = ({ query, params }, res) => __awaiter(this, void 0, void 0, function* () {
            const results = yield this.useCase.useSearchProducts(String(query.search), String(params.create_by));
            return res.json(results);
        });
        this.createProduct = ({ body, user }, res) => __awaiter(this, void 0, void 0, function* () {
            const product = yield this.useCase.useCreateProduct(Object.assign(Object.assign({}, body), { description: body.description || null, create_by: user === null || user === void 0 ? void 0 : user.id }));
            return res.status(201).json({
                code: 201,
                message: "Product created successfully",
                product,
            });
        });
        this.updateProduct = ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
            const Product = yield this.useCase.useUpdateProduct(body, body.product_id);
            return res.json(Product);
        });
        this.deleteProduct = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const Product = yield this.useCase.useDeleteProduct(params.product_id);
            return res.json(Product);
        });
        this.deleteFolderProduct = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const data = yield this.useCase.useDeleteFolderProduct(params.folder_id, params.create_by);
            return res.json(data);
        });
        this.deleteInventoryProduct = ({ params }, res) => __awaiter(this, void 0, void 0, function* () {
            const data = yield this.useCase.useDeleteInventoryProduct(params.inventory_id, params.create_by);
            return res.json(data);
        });
    }
}
exports.ProductControllers = ProductControllers;

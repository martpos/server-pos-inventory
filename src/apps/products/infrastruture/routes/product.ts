import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { ProductUseCase as UseCase } from "../../app/useCase";
import { ProductControllers as Controllers } from "../controllers";

export const ProductRoute = Router();

const MongoFolderRepository = new Repository();
const folderUseCase = new UseCase(MongoFolderRepository);
const {
  getAProduct,
  getFolderProducts,
  getInventoryProducts,
  getProducts,
  searchProducts,
  searchFolderProducts,
  searchInventoryProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteFolderProduct,
  deleteInventoryProduct,
  getProductsFromInventories,
} = new Controllers(folderUseCase);

const c = "create_by";
const i = "inventory_id";
const f = "folder_id";
const p = "product_id";

ProductRoute.get(`/get/products/:${c}`, getProducts); // query - page
ProductRoute.get(`/get/aProduct/:${c}/:${p}`, getAProduct);
ProductRoute.get(`/get/folderProducts/:${c}/:${f}`, getFolderProducts); // query - page
ProductRoute.get(`/get/inventoryProducts/:${c}/:${i}`, getInventoryProducts); // query - page
ProductRoute.get(`/search/folderProducts/:${c}/:${f}`, searchFolderProducts); // query - search
ProductRoute.get(
  `/search/inventoryProducts/:${c}/:${i}`,
  searchInventoryProducts
); // query - search
ProductRoute.get(`/search/products/:${c}`, searchProducts); // query - search
ProductRoute.post("/createProduct", createProduct);
ProductRoute.post("/getProductsFromInventories", getProductsFromInventories);
ProductRoute.put("/updateProduct", updateProduct);
ProductRoute.delete("/product/:product_id", deleteProduct);
ProductRoute.delete(`/folderProducts/:${c}/:${f}`, deleteFolderProduct);
ProductRoute.delete(`/inventoryProducts/:${c}/:${i}`, deleteInventoryProduct);

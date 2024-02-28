import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { ProductUseCase as UseCase } from "../../app/useCase";
import { ProductControllers as Controllers } from "../controllers";

export const ProductRoute = Router();

const MongoFolderRepository = new Repository();
const folderUseCase = new UseCase(MongoFolderRepository);
const {
  searchAllProducts,
  searchInventoryProducts,
  searchFolderProducts,
  searchAProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteFolderProduct,
  deleteInventoryProduct,
  searchFolders,
} = new Controllers(folderUseCase);

ProductRoute.post("/search/allProducts/:page", searchAllProducts);
ProductRoute.post("/search/inventoryProducts/:page", searchInventoryProducts);
ProductRoute.post("/search/folderProducts/:page", searchFolderProducts);
ProductRoute.post("/search/aProduct", searchAProduct);
ProductRoute.post("/", createProduct);
ProductRoute.put("/", updateProduct);
ProductRoute.get("/search/q/:create_by/:folder_id", searchFolders);
ProductRoute.delete("/:product_uuid", deleteProduct);
ProductRoute.post("/deleteFolderProduct", deleteFolderProduct);
ProductRoute.post("/deleteInventoryProduct", deleteInventoryProduct);

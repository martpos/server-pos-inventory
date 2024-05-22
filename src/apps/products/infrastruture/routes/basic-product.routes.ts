import { Router } from "express";
import { BasicProductsMongoRepository as Repository } from "../repository";
import { BasicProductUseCase as UseCase } from "../../app";
import { BasicProductsController as Controllers } from "../controllers/basic-product.controller";
import { CreateBasicProductSchema, UpdateBasicProductSchema } from "../schemas";
import { schemaValidatorZod } from "../../../../middlewares";

const basicProductsRoutes = Router();
const route = basicProductsRoutes;

const MongoFolderRepository = new Repository();
const folderUseCase = new UseCase(MongoFolderRepository);
const {
  createBasicProduct,
  updateBasicProduct,
  getManyBasicProductsFromAnFolder,
  getManyBasicProductsFromAnInventory,
  deleteManyBasicProductsFromAnFolder,
} = new Controllers(folderUseCase);

route.post(
  "",
  schemaValidatorZod(CreateBasicProductSchema),
  createBasicProduct
);
route.put("", schemaValidatorZod(UpdateBasicProductSchema), updateBasicProduct);
route.get(
  "/manyBasicProductsFromAnFolder/:folder_id",
  getManyBasicProductsFromAnFolder
);
route.delete(
  "/deleteManyBasicProductsFromAnFolder/:folder_id",
  deleteManyBasicProductsFromAnFolder
);
route.get(
  "/manyBasicProductsFromAnInventory/:inventory_id",
  getManyBasicProductsFromAnInventory
);

export { basicProductsRoutes };

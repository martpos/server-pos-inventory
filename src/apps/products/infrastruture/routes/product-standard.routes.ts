import { Router } from 'express';
import { ProductoStandardMongoRepository as Repository } from '../repository';
import { ProductStandardUseCases as UseCase } from '../../app';
import { ProductStandardControllers as Controllers } from '../controllers';
import { schemaValidatorZod } from '../../../../middlewares';
import { ProductStandardSchema } from '../schemas';

export const ProductStandardRoute = Router();

const MongoRepository = new Repository();
const UseCases = new UseCase(MongoRepository);

const {
  createProductStandard,
  deleteProductStandard,
  getProductStandardByID,
  getProductsStandardByFolderID,
  getProductsStandardByInventoryID,
  updateProductStandard,
  getProductsFromMultipleInventories,
} = new Controllers(UseCases);

ProductStandardRoute.post('/', schemaValidatorZod(ProductStandardSchema), createProductStandard);
ProductStandardRoute.get('/product/:product_id', getProductStandardByID);
ProductStandardRoute.get('/folder/:folder_id', getProductsStandardByFolderID);
ProductStandardRoute.get('/inventory/:inventory_id', getProductsStandardByInventoryID);
ProductStandardRoute.get('/multipleInventories', getProductsFromMultipleInventories);
ProductStandardRoute.put('/:product_id', updateProductStandard);
ProductStandardRoute.delete('/:product_id', deleteProductStandard);

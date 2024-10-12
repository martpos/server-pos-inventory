import { Router } from 'express';
import { MongoRepository as Repository } from '../repository/mongo';
import { InventoryUseCase as UseCase } from '../../app/use-case';
import { InventoryController as Controllers } from '../controllers/ctrl';
import { ProductoStandardMongoRepository } from '../../../products';
import { FolderMongoRepository } from '../../../folder';

export const InventoryRoute = Router();

const MongoInventoryRepository = new Repository(
  new ProductoStandardMongoRepository(),
  new FolderMongoRepository(new ProductoStandardMongoRepository()),
);
const inventoryUseCase = new UseCase(MongoInventoryRepository);
const {
  getInventories,
  getAInventory,
  searchInventories,
  createInventory,
  updateInventory,
  deleteInventory,
  getMultipleInventories,
} = new Controllers(inventoryUseCase);

InventoryRoute.post('', createInventory);
InventoryRoute.get('/i/:id', getAInventory);
InventoryRoute.put('/:id', updateInventory);
InventoryRoute.delete('/:id', deleteInventory);
InventoryRoute.get('/inventories', getInventories);
InventoryRoute.post('/getMultipleInventories', getMultipleInventories);
InventoryRoute.get('/searchInventories', searchInventories);

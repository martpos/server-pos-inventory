import { Router } from 'express';
import { MongoRepository as Repository } from '../repository/mongo';
import { InventoryUseCase as UseCase } from '../../app/use-case';
import { InventoryController as Controllers } from '../controllers/ctrl';

export const inventoryRoute = Router();

const MongoInventoryRepository = new Repository();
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

inventoryRoute.post('', createInventory);
inventoryRoute.get('/i/:id', getAInventory);
inventoryRoute.put('/:id', updateInventory);
inventoryRoute.delete('/:id', deleteInventory);
inventoryRoute.get('/inventories', getInventories);
inventoryRoute.post('/getMultipleInventories', getMultipleInventories);
inventoryRoute.get('/searchInventories', searchInventories);

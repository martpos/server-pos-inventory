import { Router } from 'express';
import { FolderMongoRepository as Repository } from '../repository/mongo';
import { FoldersUseCase as UseCase } from '../../app/useCase';
import { FolderController as Controllers } from '../controllers';
import { ProductoStandardMongoRepository } from '../../../products';

export const FolderRoute = Router();
const route = FolderRoute;

const MongoFolderRepository = new Repository(new ProductoStandardMongoRepository());
const folderUseCase = new UseCase(MongoFolderRepository);
const {
  getFolders,
  getAFolder,
  getInventoryFolders,
  getForAnInventoryFolder,
  searchInventoryFolders,
  searchFolders,
  createFolder,
  updateFolder,
  deleteFolder,
  deleteInventoryFolder,
} = new Controllers(folderUseCase);

const c = 'create_by';
const i = 'inventory_id';
const f = 'folder_id';

route.post('', createFolder);
route.get(`/:folder_id`, getAFolder);
route.get(`/inventoryFolders/:inventory_id`, getInventoryFolders);
route.delete(`/inventoryFolder/:inventory_id`, deleteInventoryFolder);
route.get(`/searchInventoryFolders/:inventory_id`, searchInventoryFolders);
route.delete(`/:folder_id`, deleteFolder);
route.put('', updateFolder);

route.get(`/get/folders/:${c}`, getFolders);
route.get(`/get/faiFolder/:${c}/:${i}/:${f}`, getForAnInventoryFolder);
route.get(`/search/folders/:${c}`, searchFolders);

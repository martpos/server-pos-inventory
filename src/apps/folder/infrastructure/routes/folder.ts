import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { FoldersUseCase as UseCase } from "../../app/useCase";
import { FolderController as Controllers } from "../controllers";

export const FolderRoute = Router();
const route = FolderRoute;

const MongoFolderRepository = new Repository();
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

const c = "create_by";
const i = "inventory_id";
const f = "folder_id";

route.post("/folder", createFolder);
route.get(`/folder/:folder_id`, getAFolder);
route.get(`/inventoryFolders/:inventory_id`, getInventoryFolders);
route.delete(`/inventoryFolder/:inventory_id`, deleteInventoryFolder);
route.get(`/searchInventoryFolders/:inventory_id`, searchInventoryFolders);

route.get(`/get/folders/:${c}`, getFolders);
route.get(`/get/faiFolder/:${c}/:${i}/:${f}`, getForAnInventoryFolder);
route.get(`/search/folders/:${c}`, searchFolders);
route.put("/updateFolder", updateFolder);
route.delete(`/folder/:${f}`, deleteFolder);

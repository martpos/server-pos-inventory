import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { FoldersUseCase as UseCase } from "../../app/useCase";
import { FolderController as Controllers } from "../controllers";

export const FolderRoute = Router();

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

FolderRoute.get(`/inventoryFolders/:inventory_id`, getInventoryFolders); // query - page
FolderRoute.get(`/folder/:folder_id`, getAFolder);
FolderRoute.post("/folder", createFolder);
FolderRoute.delete(`/inventoryFolder/:inventory_id`, deleteInventoryFolder);

FolderRoute.get(`/get/folders/:${c}`, getFolders);
FolderRoute.get(`/get/faiFolder/:${c}/:${i}/:${f}`, getForAnInventoryFolder);
FolderRoute.get(`/search/inventoryFolders/:${c}/:${i}`, searchInventoryFolders);
FolderRoute.get(`/search/folders/:${c}`, searchFolders);
FolderRoute.put("/updateFolder", updateFolder);
FolderRoute.delete(`/folder/:${f}`, deleteFolder);

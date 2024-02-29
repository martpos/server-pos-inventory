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

FolderRoute.get(`/get/folders/:${c}`, getFolders);
FolderRoute.get(`/get/Afolder/:${c}/:${f}`, getAFolder);
FolderRoute.get(`/get/inventoryFolders/:${c}/:${i}`, getInventoryFolders); // query - page
FolderRoute.get(`/get/faiFolder/:${c}/:${i}/:${f}`, getForAnInventoryFolder);
FolderRoute.get(`/search/inventoryFolders/:${c}/:${i}`, searchInventoryFolders);
FolderRoute.get(`/search/folders/:${c}`, searchFolders);
FolderRoute.post("/createFolder", createFolder);
FolderRoute.put("/updateFolder", updateFolder);
FolderRoute.delete(`/inventoryFolder/:${c}/:${i}`, deleteInventoryFolder);
FolderRoute.delete(`/folder/:${f}`, deleteFolder);

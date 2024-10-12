import mongoose from 'mongoose';
import { Folder } from './entity';

export interface paginate {
  page: number;
  limit: number;
}

interface get {
  getFolders(create_by: string): Promise<string>;
  getInventoryFolders(inventory_id: string, paginate: paginate): Promise<any>;
  getAFolder(folder_id: string, create_by: string): Promise<any>;
  getForAnInventoryFolder(folder_id: string, create_by: string, inventory_id: string): Promise<any>;
}

interface search {
  searchFolders(query: string, create_by: string): Promise<any>;
  searchInventoryFolders(query: string, create_by: string, inventory_id: string): Promise<any>;
}

export interface FolderRepository extends get, search {
  createFolder(folderData: Folder): Promise<any>;
  updateFolder(folderData: Folder, folder_id: string): Promise<any>;
  deleteFolder(create_by: string, folder_id: string): Promise<any>;
  deleteInventoryFolders(
    inventory_id: string,
    create_by: string,
    session?: mongoose.ClientSession,
  ): Promise<any>;
}

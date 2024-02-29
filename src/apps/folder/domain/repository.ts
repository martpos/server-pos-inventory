import { Folder } from "./entity";

interface get {
  getFolders(create_by: string): Promise<any>;
  getInventoryFolders(
    inventory_id: string,
    create_by: string,
    paginate: { page: number }
  ): Promise<any>;
  getAFolder(folder_id: string, create_by: string): Promise<any>;
  getForAnInventoryFolder(
    folder_id: string,
    create_by: string,
    inventory_id: string
  ): Promise<any>;
}

interface search {
  searchFolders(query: string, create_by: string): Promise<any>;
  searchInventoryFolders(
    query: string,
    create_by: string,
    inventory_id: string
  ): Promise<any>;
}

export interface FolderRepository extends get, search {
  createFolder(folderData: Folder): Promise<any>;
  updateFolder(folderData: Folder, folder_id: string): Promise<any>;
  deleteFolder(folder_id: string): Promise<any>;
  deleteInventoryFolders(inventory_id: string, create_by: string): Promise<any>;
}

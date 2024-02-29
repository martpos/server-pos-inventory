import { FolderRepository } from "../domain/repository";
import { FolderValue } from "../domain/value";
import { Folder } from "../domain/entity";

export class FoldersUseCase {
  constructor(private readonly Folder: FolderRepository) {}
  public useGetFolders = async (create_by: string) => {
    return await this.Folder.getFolders(create_by);
  };
  public useGetInventoryFolders = async (
    inventory_id: string,
    create_by: string,
    paginate: { page: number }
  ) => {
    return await this.Folder.getInventoryFolders(
      inventory_id,
      create_by,
      (paginate = { page: paginate.page })
    );
  };
  public useGetAFolder = async (folder_uuid: string, create_by: string) => {
    return await this.Folder.getAFolder(folder_uuid, create_by);
  };
  public useGetForAnInventoryFolder = async (
    folder_uuid: string,
    create_by: string,
    inventory_id: string
  ) => {
    return await this.Folder.getForAnInventoryFolder(
      folder_uuid,
      create_by,
      inventory_id
    );
  };

  public useSearchInventoryFolders = async (
    query: string,
    create_by: string,
    inventory_id: string
  ) => {
    return await this.Folder.searchInventoryFolders(
      query,
      create_by,
      inventory_id
    );
  };
  public useSearchFolders = async (query: string, create_by: string) => {
    return await this.Folder.searchFolders(query, create_by);
  };

  public useCreate = async (data: Folder) => {
    const invValue = new FolderValue(data);
    return await this.Folder.createFolder(invValue);
  };
  public useUpdate = async (data: Folder, folder_uuid: string) => {
    return await this.Folder.updateFolder(data, folder_uuid);
  };
  public useDelete = async (folder_uuid: string) => {
    return await this.Folder.deleteFolder(folder_uuid);
  };
  public useDeleteInventoryFolders = async (
    inventory_id: string,
    create_by: string
  ) => {
    return await this.Folder.deleteInventoryFolders(inventory_id, create_by);
  };
}

import { Folder } from "../../domain/entity";
import { FolderRepository } from "../../domain/repository";
import { FolderModel } from "../models/folder.schema";

const Unauthorized = {
  status: 401,
  message: "Unauthorized access",
};

export class MongoRepository implements FolderRepository {
  async getFolders(create_by: string): Promise<any> {
    return await FolderModel.paginate({ create_by });
  }
  async getInventoryFolders(
    inventory_id: string,
    create_by: string,
    paginate: { page: number }
  ): Promise<any> {
    const folders = await FolderModel.paginate(
      { inventory_id },
      { page: paginate.page }
    );
    if (folders.docs.length === 0) {
      return folders;
    }
    if (folders.docs[0]?.create_by !== create_by) return Unauthorized;
    return folders;
  }
  async getAFolder(folder_uuid: string, create_by: string): Promise<any> {
    const folder = await FolderModel.findOne({ uuid: folder_uuid });
    if (folder === null) {
      return {
        status: 404,
        folder: null,
        message: "Folder Not Found",
      };
    }
    if (folder?.create_by !== create_by) return Unauthorized;
    return folder;
  }
  async getForAnInventoryFolder(
    folder_uuid: string,
    create_by: string,
    inventory_id: string
  ): Promise<any> {
    const folder = await FolderModel.findOne({
      uuid: folder_uuid,
      inventory_id,
    });
    if (folder?.create_by !== create_by) return Unauthorized;
    return folder;
  }
  async searchFolders(query: string, create_by: string): Promise<any> {
    const results = await FolderModel.find({
      create_by,
      $or: [
        { uuid: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ],
    });
    return results;
  }
  async searchInventoryFolders(
    query: string,
    create_by: string,
    inventory_id: string
  ): Promise<any> {
    const results = await FolderModel.find({
      create_by,
      inventory_id,
      $or: [
        { name: { $regex: query, $options: "i" } },
        { uuid: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ],
    });
    return results;
  }
  async createFolder(folderData: Folder): Promise<any> {
    return await FolderModel.create(folderData);
  }
  async updateFolder(folderData: Folder, folder_uuid: string): Promise<any> {
    return await FolderModel.findOneAndUpdate(
      { uuid: folder_uuid },
      folderData
    );
  }
  async deleteFolder(folder_uuid: string): Promise<any> {
    const res = await FolderModel.findOneAndDelete({ uuid: folder_uuid });
    return res;
  }
  async deleteInventoryFolders(
    inventory_id: string,
    create_by: string
  ): Promise<any> {
    const product = await FolderModel.findOne({ inventory_id });
    const res = await FolderModel.deleteMany({ inventory_id });
    if (product === null) return res;
    if (product?.create_by !== create_by) return Unauthorized;
    return res;
  }
}

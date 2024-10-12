import mongoose from 'mongoose';
import { Folder } from '../../domain/entity';
import { FolderRepository, paginate } from '../../domain/repository';
import { FolderModel } from '../models/folder.schema';
import { ProductoStandardMongoRepository } from '../../../products';

const Unauthorized = {
  status: 401,
  message: 'Unauthorized access',
};

export class FolderMongoRepository implements FolderRepository {
  constructor(private useProducts: ProductoStandardMongoRepository) {}
  async getFolders(create_by: string): Promise<undefined | any> {
    return await FolderModel.paginate({ create_by });
  }
  async getInventoryFolders(inventory_id: string, paginate: paginate): Promise<any> {
    const folders = await FolderModel.paginate(
      { inventory_id },
      { page: paginate.page, limit: paginate.limit, sort: { createdAt: -1 } },
    );

    const recent = await FolderModel.find({ inventory_id }).sort({ createdAt: -1 }).limit(5);

    const data = { ...folders, recent };
    return data;
  }
  async getAFolder(folder_id: string, create_by: string): Promise<any> {
    const folder = await FolderModel.findOne({ uuid: folder_id, create_by });
    return folder;
  }
  async getForAnInventoryFolder(
    folder_uuid: string,
    create_by: string,
    inventory_id: string,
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
        { uuid: { $regex: query, $options: 'i' } },
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
    });
    return results;
  }

  async searchInventoryFolders(
    query: string,
    create_by: string,
    inventory_id: string,
  ): Promise<any> {
    const folders = await FolderModel.find(
      {
        create_by,
        inventory_id,
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
        ],
      },
      {},
      { sort: { createdAt: -1 } },
    );
    return folders;
  }

  async createFolder(folderData: Folder): Promise<any> {
    return await FolderModel.create(folderData);
  }
  async updateFolder(data: Folder, folder_id: string): Promise<any> {
    const folder = await FolderModel.findOneAndUpdate(
      {
        uuid: folder_id,
        inventory_id: data.inventory_id,
        create_by: data.create_by,
      },
      data,
      { new: true },
    );

    return folder;
  }
  async deleteFolder(create_by: string, folder_id: string): Promise<any> {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      await this.useProducts.deleteProductStandardsByEntity(
        create_by,
        'folder',
        folder_id,
        session,
      );

      const res = await FolderModel.findOneAndDelete({ uuid: folder_id }, { new: true });

      await session.commitTransaction();

      return res;
    } catch (error) {
      await session.abortTransaction();
      return null;
    } finally {
      session.endSession();
    }
  }
  async deleteInventoryFolders(
    inventory_id: string,
    create_by: string,
    session?: mongoose.ClientSession,
  ): Promise<any> {
    const res = await FolderModel.deleteMany({ create_by, inventory_id }).session(session || null);
    return res;
  }
}

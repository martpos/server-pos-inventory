import { Inventory, paginate } from '../../domain/entity';
import { InventoryRepository } from '../../domain/repository';
import { Inventory as InventoryModel } from '../models/inventory';
import { ProductoStandardMongoRepository } from '../../../products';
import mongoose from 'mongoose';
import { FolderMongoRepository } from '../../../folder';

export class MongoRepository implements InventoryRepository {
  constructor(
    private useProducts: ProductoStandardMongoRepository,
    private useFolder: FolderMongoRepository,
  ) {}
  async getMultipleInventories(create_by: string, ids: string[]): Promise<any> {
    try {
      // Buscar los inventarios existentes
      const inventories = await InventoryModel.find(
        { create_by, uuid: { $in: ids } },
        { uuid: 1, name: 1, _id: 0 },
      );

      // Crear un mapa de los inventarios encontrados, usando el uuid como clave
      const inventoryMap = new Map(inventories.map((inv) => [inv.uuid, inv]));

      // Construir el array final que incluirá todos los UUIDs del array original
      const result = ids.map((uuid) => {
        // Si existe en el mapa, se devuelve tal cual, si no, se devuelve con name: null
        return inventoryMap.get(uuid) || { uuid, name: null };
      });

      return result;
    } catch (error) {
      return null;
    }
  }
  async searchInventories(query: string, create_by: string): Promise<any> {
    try {
      const results = await InventoryModel.find({
        create_by,
        $or: [
          { uuid: { $regex: query, $options: 'i' } },
          { name: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
        ],
      });
      return results;
    } catch (error) {
      return null;
    }
  }

  async getAInventory(uuid: string): Promise<any> {
    const inventory = await InventoryModel.findOne({ uuid });
    return inventory;
  }
  async getInventories(create_by: string, paginate: paginate): Promise<any> {
    try {
      const inventory = await InventoryModel.paginate(
        { create_by },
        {
          page: paginate.page,
          limit: paginate.limit,
          sort: { createdAt: -1 },
          select: ['-_id'],
        },
      );
      return inventory;
    } catch (error) {
      return null;
    }
  }
  async createInventory(Inventory: Inventory): Promise<any> {
    const inventory = await InventoryModel.create(Inventory);
    return inventory;
  }
  async updateInventory(Inventory: Inventory, uuid: string): Promise<any> {
    const inventory = await InventoryModel.findOneAndUpdate({ uuid: uuid }, Inventory, {
      new: true,
    });
    return inventory;
  }
  async deleteInventory(account_id: string, uuid: string): Promise<any> {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const deleteResult = await this.useProducts.deleteProductStandardsByEntity(
        account_id,
        'inventory',
        uuid,
        session,
      );

      if (deleteResult.code !== 200) {
        throw new Error('Failed to delete products, aborting transaction');
      }

      await this.useFolder.deleteInventoryFolders(uuid, account_id, session);

      const inventory = await InventoryModel.findOneAndDelete({ uuid }, { new: true, session });

      if (!inventory) {
        throw new Error('Failed to delete inventory, aborting transaction');
      }

      await session.commitTransaction();

      return inventory;
    } catch (error) {
      await session.abortTransaction();
      console.error('Transaction aborted due to an error:', error);
      return {
        code: 500,
        message: 'Failed to delete inventory',
        data: null,
      };
    } finally {
      session.endSession();
    }
  }
}

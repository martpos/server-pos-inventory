import { model } from 'mongoose';
import { Inventory, paginate } from '../../domain/entity';
import { InventoryRepository } from '../../domain/repository';
import { Inventory as InventoryModel } from '../models/inventory';

export class MongoRepository implements InventoryRepository {
  async getMultipleInventories(create_by: string, ids: string[]): Promise<any> {
    try {
      const inventories = await InventoryModel.find(
        { create_by, uuid: { $in: ids } },
        { uuid: 1, name: 1, _id: 0 },
      );
      return inventories;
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
        { page: paginate.page, limit: paginate.limit, sort: { createdAt: -1 } },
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
  async deleteInventory(uuid: string): Promise<any> {
    const inventory = await InventoryModel.findOneAndDelete({ uuid }, { new: true });
    return inventory;
  }
}

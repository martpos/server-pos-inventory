import { Inventory, paginate } from "../../domain/entity";
import { InventoryRepository } from "../../domain/repository";
import { Inventory as InventoryModel } from "../models/inventory";

export class MongoRepository implements InventoryRepository {
  async searchInventories(query: string, create_by: string): Promise<any> {
    const results = await InventoryModel.find({
      create_by,
      $or: [
        { uuid: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ],
    });
    return results;
  }
  async getAInventory(uuid: string, create_by: string): Promise<any> {
    const inventory = await InventoryModel.findOne({ uuid });
    if (inventory?.create_by !== create_by) {
      return {
        status: 401,
        message: "Unauthorized access",
        inventory: null,
      };
    }
    return {
      inventory,
      status: 204,
      message: "Complete search inventory.",
    };
  }
  async getInventories(create_by: string, paginate: paginate): Promise<any> {
    const inventory = await InventoryModel.paginate(
      { create_by },
      { page: paginate.page, limit: paginate.limit }
    );
    return inventory;
  }
  async createInventory(Inventory: Inventory): Promise<any> {
    const inventory = await InventoryModel.create(Inventory);
    return inventory;
  }
  async updateInventory(Inventory: Inventory, uuid: string): Promise<any> {
    const inventory = await InventoryModel.findOneAndUpdate(
      { uuid: uuid },
      Inventory,
      { new: true }
    );
    return inventory;
  }
  async deleteInventory(uuid: string): Promise<any> {
    const inventory = await InventoryModel.findOneAndDelete(
      { uuid },
      { new: true }
    );
    return inventory;
  }
}

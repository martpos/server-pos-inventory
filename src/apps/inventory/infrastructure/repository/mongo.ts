import { Inventory } from "../../domain/entity";
import { InventoryRepository } from "../../domain/repository";
import { Inventory as InventoryModel } from "../models/inventory";

export class MongoRepository implements InventoryRepository {
  async searchInventory(query: string, create_by: string): Promise<any> {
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
  async findById(uuid: string, create_by: string): Promise<any> {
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
  findAll(create_by: string, paginate: { page: number }): Promise<any> {
    const inventory = InventoryModel.paginate(
      { create_by },
      { page: paginate.page }
    );
    return inventory;
  }
  create(Inventory: Inventory): Promise<any> {
    const inventory = InventoryModel.create(Inventory);
    return inventory;
  }
  update(Inventory: Inventory, uuid: string): Promise<any> {
    const inventory = InventoryModel.findOneAndUpdate(
      { uuid: uuid },
      Inventory
    );
    return inventory;
  }
  delete(uuid: string): Promise<any> {
    const inventory = InventoryModel.findOneAndDelete({ uuid });
    return inventory;
  }
}

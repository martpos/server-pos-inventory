import { InventoryRepository } from "../domain/repository";
import { Inventory } from "../domain/entity";
import { InventoryValue } from "../domain/value";

export class InventoryUseCase {
  constructor(private readonly Inventory: InventoryRepository) {}
  public useGetInventories = async (
    create_by: string,
    paginate: { page: number }
  ) => {
    const invCreated = await this.Inventory.getInventories(create_by, {
      page: paginate.page,
    });
    return invCreated;
  };
  public useGetAInventory = async (inventory_id: string, create_by: string) => {
    const invCreated = await this.Inventory.getAInventory(
      inventory_id,
      create_by
    );
    return invCreated;
  };
  public useSearchInventories = async (query: string, create_by: string) => {
    const search = await this.Inventory.searchInventories(query, create_by);
    return search;
  };
  public useCreateInventory = async (data: Inventory) => {
    const invValue = new InventoryValue(data);
    const invCreated = await this.Inventory.createInventory(invValue);
    return invCreated;
  };
  public useUpdateInventory = async (data: Inventory, inventory_id: string) => {
    const invCreated = await this.Inventory.updateInventory(data, inventory_id);
    return invCreated;
  };
  public useDeleteInventory = async (inventory_id: string) => {
    const invCreated = await this.Inventory.deleteInventory(inventory_id);
    return invCreated;
  };
}

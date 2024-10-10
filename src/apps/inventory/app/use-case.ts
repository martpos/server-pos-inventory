import { InventoryRepository } from '../domain/repository';
import { Inventory, paginate } from '../domain/entity';
import { InventoryValue } from '../domain/value';

export class InventoryUseCase {
  constructor(private readonly Inventory: InventoryRepository) {}
  public useGetInventories = async (create_by: string, Paginate: paginate) => {
    const invCreated = await this.Inventory.getInventories(create_by, Paginate);
    return invCreated;
  };
  public useGetAInventory = async (inventory_id: string) => {
    const invCreated = await this.Inventory.getAInventory(inventory_id);
    return invCreated;
  };
  public useGetMultipleInventories = async (create_by: string, ids: string[]) => {
    const inventories = await this.Inventory.getMultipleInventories(create_by, ids);
    return inventories;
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
  public useDeleteInventory = async (account_id: string, inventory_id: string) => {
    const invCreated = await this.Inventory.deleteInventory(account_id, inventory_id);
    return invCreated;
  };
}

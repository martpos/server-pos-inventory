import { Inventory } from "./entity";

interface get {
  getInventories(create_by: string, paginate: { page: number }): Promise<any>;
  getAInventory(inventory_id: string, create_by: string): Promise<any>;
}
interface search {
  searchInventories(query: string, create_by: string): Promise<any>;
}
export interface InventoryRepository extends get, search {
  createInventory(Inventory: Inventory): Promise<any>;
  updateInventory(Inventory: Inventory, inventory_id: string): Promise<any>;
  deleteInventory(inventory_id: string): Promise<any>;
}

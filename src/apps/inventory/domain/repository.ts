import { Inventory, paginate } from './entity';

interface get {
  getInventories(create_by: string, paginate: paginate): Promise<any>;
  getAInventory(inventory_id: string): Promise<any>;
  getMultipleInventories(create_by: string, ids: string[]): Promise<any>;
}

interface search {
  searchInventories(query: string, create_by: string): Promise<any>;
}
export interface InventoryRepository extends get, search {
  createInventory(Inventory: Inventory): Promise<any>;
  updateInventory(Inventory: Inventory, inventory_id: string): Promise<any>;
  deleteInventory(account_id: string, inventory_id: string): Promise<any>;
}

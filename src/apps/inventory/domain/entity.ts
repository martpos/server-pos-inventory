export type Inventory = {
  name: string;
  description: string;
  create_by: string;
};

export interface paginate {
  page: number | undefined;
  limit: number | undefined;
}

export interface InventoryEntity {
  uuid: string;
  mid: string;
  name: string;
  description: string;
  creation_date: number;
  create_by: string;
}

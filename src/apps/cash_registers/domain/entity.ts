export interface AssignInventories {
  name: string;
  inventory_id: string;
}

export interface CashRegisters {
  name: string;
  code: number;
  auth: {
    id: string;
  };
  authorized_persons: string[];
  assigned_inventories: AssignInventories[];
}

export interface CashRegistersEntity {
  id: string;
  name: string;
  code: number;
  auth: {
    id: string;
  };
  authorized_persons: string[];
  assigned_inventories: AssignInventories[];
}

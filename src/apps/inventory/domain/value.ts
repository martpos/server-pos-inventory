import { mid } from 'mart-id';
import { Inventory, InventoryEntity } from './entity';
import { v4 as uuid } from 'uuid';

export class InventoryValue implements InventoryEntity {
  uuid: string;
  name: string;
  description: string;
  creation_date: number;
  create_by: string;
  mid: string;

  constructor({ name, description, create_by }: Inventory) {
    this.uuid = uuid();
    this.mid = mid({ prefix: 'INVE', length: '16' });
    this.name = name;
    this.description = description;
    this.creation_date = Date.now();
    this.create_by = create_by;
  }
}

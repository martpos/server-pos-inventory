import {
  AssignInventories,
  CashRegisters,
  CashRegistersEntity,
} from "./entity";
import { v4 as uuid } from "uuid";

export class CashRegistersValue implements CashRegistersEntity {
  id: string;
  name: string;
  code: number;
  auth: { id: string };
  authorized_persons: string[];
  assigned_inventories: AssignInventories[];

  constructor({
    name,
    code,
    auth,
    authorized_persons,
    assigned_inventories,
  }: CashRegisters) {
    this.id = uuid();
    this.name = name;
    this.code = code;
    this.auth = { id: auth.id };
    this.authorized_persons = authorized_persons;
    this.assigned_inventories = assigned_inventories;
  }
}

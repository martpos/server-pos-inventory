import {
  cashRegisterStatusEntity,
  cashRegisterStatus,
} from "../entity/cashRegisterStatus";
import { v4 as uuid } from "uuid";

export class cashRegisterStatusValue implements cashRegisterStatusEntity {
  id: string;
  ref: string;
  status: boolean;
  details: {
    open: { status: boolean; date: string };
    close: { status: boolean; date: string | null };
  };
  auth: { id: string };
  cash_register_id: string;

  constructor({ auth, cash_register_id, status, details }: cashRegisterStatus) {
    this.id = uuid();
    this.ref = uuid();
    this.status = status;
    this.details = details;
    this.auth = auth;
    this.cash_register_id = cash_register_id;
  }
}

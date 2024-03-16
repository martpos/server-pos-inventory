import { cashRegisterStatus } from "../entity/cashRegisterStatus";

export type status = {
  cash_register_status_ref: string;
  auth: {
    id: string;
  };
};

export interface cashRegisterStatusRepository {
  openCashRegister: (data: cashRegisterStatus) => Promise<any>;
  closedCashRegister: (data: status) => Promise<any>;
}

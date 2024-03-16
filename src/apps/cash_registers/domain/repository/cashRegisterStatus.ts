import { cashRegisterStatus } from "../entity/cashRegisterStatus";

export type status = {
  cash_register_status_ref: string;
  auth: {
    id: string;
  };
};

export interface cashRegisterStatusRepository {
  getCashRegistersStatus: (auth: {
    auth: {
      id: string;
    };
  }) => Promise<any>;
  getACashRegisterStatus: (data: status) => Promise<any>;
  openCashRegister: (data: cashRegisterStatus) => Promise<any>;
  closedCashRegister: (data: status) => Promise<any>;
}

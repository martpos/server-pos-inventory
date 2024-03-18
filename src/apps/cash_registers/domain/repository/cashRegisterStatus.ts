import { cashRegisterStatus } from "../entity/cashRegisterStatus";

export type status = {
  paginate?: {
    page?: number;
    limit?: number;
  };
  cash_register_id: string;
  auth: {
    id: string;
  };
};

export interface cashRegisterStatusRepository {
  getCashRegistersStatus: (data: status) => Promise<any>;
  getACashRegisterStatus: (data: status) => Promise<any>;
  openCashRegister: (data: cashRegisterStatus) => Promise<any>;
  closedCashRegister: (data: status) => Promise<any>;
}

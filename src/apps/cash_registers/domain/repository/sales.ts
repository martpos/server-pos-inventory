import { sales } from "../entity/sales";

export interface salesRepository {
  getSales: (auth: { id: string }) => Promise<any>;
  getASale: (sales_id: string, auth: { id: string }) => Promise<any>;
  getSalesACashRegister: (
    cash_register_id: string,
    auth: { id: string }
  ) => Promise<any>;
  getSalesACashRegisterStatus: (
    cash_register_status_ref: string,
    auth: { id: string }
  ) => Promise<any>;
  createSale: (data: sales) => Promise<any>;
}

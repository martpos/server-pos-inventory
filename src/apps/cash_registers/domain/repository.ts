import { CashRegisters, AssignInventories } from "./entity";

export interface CashRegistersRepository {
  assignInventories(
    data: AssignInventories[],
    cash_registers_id: string
  ): Promise<any>;
  removeInventories(
    data: AssignInventories[],
    cash_registers_id: string
  ): Promise<any>;
  getCashRegisters(auth: { id: string }): Promise<any>;
  getACashRegisters(
    auth: { id: string },
    cash_registers_id: string
  ): Promise<any>;
  createCashRegisters(data: CashRegisters): Promise<any>;
  updateCashRegisters(
    data: CashRegisters,
    cash_registers_id: string
  ): Promise<any>;
  deleteCashRegisters(cash_registers_id: string): Promise<any>;
}

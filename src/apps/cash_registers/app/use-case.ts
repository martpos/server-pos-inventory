import { AssignInventories, CashRegisters } from "../domain/entity";
import { CashRegistersRepository } from "../domain/repository";
import { CashRegistersValue } from "../domain/value";

export class CashRegistersUseCase {
  constructor(private readonly CashRegisters: CashRegistersRepository) {}
  public useGetCashRegisters = async (auth: { id: string }) => {
    const CashRegisters = await this.CashRegisters.getCashRegisters(auth);
    return CashRegisters;
  };
  public useGetACashRegisters = async (
    auth: { id: string },
    cash_registers_id: string
  ) => {
    const ACashRegisters = await this.CashRegisters.getACashRegisters(
      auth,
      cash_registers_id
    );
    return ACashRegisters;
  };
  public useAssignInventories = async (
    data: AssignInventories[],
    cash_registers_id: string
  ) => {
    const assignInventories = await this.CashRegisters.assignInventories(
      data,
      cash_registers_id
    );
    return assignInventories;
  };
  public useRemoveInventories = async (
    data: AssignInventories[],
    cash_registers_id: string
  ) => {
    const assignInventories = await this.CashRegisters.removeInventories(
      data,
      cash_registers_id
    );
    return assignInventories;
  };
  public useCreateCashRegisters = async (data: CashRegisters) => {
    const value = new CashRegistersValue(data);
    const CashRegistersCreated = await this.CashRegisters.createCashRegisters(
      value
    );
    return CashRegistersCreated;
  };
  public useUpdateCashRegisters = async (
    data: CashRegisters,
    cash_registers_id: string
  ) => {
    const updateCashRegisters = await this.CashRegisters.updateCashRegisters(
      data,
      cash_registers_id
    );
    return updateCashRegisters;
  };
  public useDeleteCashRegisters = async (cash_registers_id: string) => {
    const updateCashRegisters = await this.CashRegisters.deleteCashRegisters(
      cash_registers_id
    );
    return updateCashRegisters;
  };
}

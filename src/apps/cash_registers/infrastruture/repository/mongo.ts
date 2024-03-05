import { AssignInventories, CashRegisters } from "../../domain/entity";
import { CashRegistersRepository } from "../../domain/repository";
import { CashRegisters as CashRegistersModel } from "../models/cash_registers";

export class MongoRepository implements CashRegistersRepository {
  async assignInventories(
    data: AssignInventories[],
    auth: { id: string }
  ): Promise<any> {
    const box = await CashRegistersModel.findOne({ "auth.id": auth.id });

    if (!box) {
      return { status: 404, message: "Cash register not found" };
    }

    box.assigned_inventories.push(...data);
    await box.save();
    return box;
  }
  async getCashRegisters(auth: { id: string }): Promise<any> {
    const boxes = await CashRegistersModel.paginate({ "auth.id": auth.id });
    return boxes;
  }
  async getACashRegisters(
    auth: { id: string },
    cash_registers_id: string
  ): Promise<any> {
    const CashRegister = await CashRegistersModel.findOne({
      "auth.id": auth.id,
      id: cash_registers_id,
    });
    return CashRegister;
  }
  async createCashRegisters(data: CashRegisters): Promise<any> {
    const NewCashRegister = await CashRegistersModel.create(data);
    return NewCashRegister;
  }
  async updateCashRegisters(
    data: CashRegisters,
    cash_registers_id: string
  ): Promise<any> {
    await CashRegistersModel.findOneAndUpdate({ id: cash_registers_id }, data);
  }
}

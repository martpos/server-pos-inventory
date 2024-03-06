import { AssignInventories, CashRegisters } from "../../domain/entity";
import { CashRegistersRepository } from "../../domain/repository";
import { CashRegisters as CashRegistersModel } from "../models/cash_registers";

export class MongoRepository implements CashRegistersRepository {
  async assignInventories(
    data: AssignInventories[],
    cash_registers_id: string
  ): Promise<any> {
    const box = await CashRegistersModel.findOne({ id: cash_registers_id });

    if (!box) {
      return { status: 404, message: "Cash register not found" };
    }

    for (const newInventory of data) {
      const existingInventoryIndex = box.assigned_inventories.findIndex(
        (existingInventory) =>
          existingInventory.inventory_id === newInventory.inventory_id
      );

      if (existingInventoryIndex !== -1) {
        box.assigned_inventories[existingInventoryIndex] = newInventory;
        await box.save();
        return {
          status: 200,
          message: "Inventory was updated",
        };
      } else {
        box.assigned_inventories.push(newInventory);
        await box.save();
        return {
          status: 200,
          message: "New inventory added",
        };
      }
    }
  }
  async removeInventories(
    data: AssignInventories[],
    cash_registers_id: string
  ): Promise<any> {
    const box = await CashRegistersModel.findOne({ id: cash_registers_id });

    if (!box) {
      return { status: 404, message: "Cash register not found" };
    }

    let inventoryRemoved = false;

    for (const removedInventory of data) {
      const existingInventoryIndex = box.assigned_inventories.findIndex(
        (existingInventory) =>
          existingInventory.inventory_id === removedInventory.inventory_id
      );

      if (existingInventoryIndex !== -1) {
        box.assigned_inventories.splice(existingInventoryIndex, 1);
        inventoryRemoved = true;
      }
    }

    if (inventoryRemoved) {
      await box.save();
    }

    return {
      status: 200,
      message: inventoryRemoved
        ? "Inventories removed successfully"
        : "No inventories were removed",
    };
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
    if (CashRegister === null) {
      return {
        status: 401,
        box: null,
        message:
          "Something went wrong! You probably don't have the necessary permissions to view this cash register or this cash register has been deleted",
      };
    }
    return {
      status: 204,
      box: CashRegister,
    };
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
  async deleteCashRegisters(cash_registers_id: string): Promise<any> {
    await CashRegistersModel.findOneAndDelete({ id: cash_registers_id });
  }
}

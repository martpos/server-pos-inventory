import { cashRegisterStatus } from "../../domain/entity/cashRegisterStatus";
import {
  cashRegisterStatusRepository,
  status,
} from "../../domain/repository/cashRegisterStatus";
import { CashRegisterStatus } from "../models/cashRegisterStatus";

export class CashRegisterStatusMongoRepository
  implements cashRegisterStatusRepository
{
  async getCashRegistersStatus(data: status): Promise<any> {
    if (data.auth.id === undefined) {
      return {
        status: 404,
        auth: {
          id: "required",
        },
        message: "Properties required",
      };
    }
    const cashRegistersStatus = await CashRegisterStatus.paginate(
      {
        "auth.id": data.auth.id,
        cash_register_id: data.cash_register_id,
      },
      {
        page: data.paginate?.page ?? 1,
        limit: data.paginate?.limit ?? 10,
      }
    );
    return cashRegistersStatus;
  }
  async getACashRegisterStatus(data: status): Promise<any> {
    if (data.auth.id === undefined || data.cash_register_id === undefined) {
      return {
        status: 404,
        auth: {
          id: data.auth.id ?? "required",
        },
        cash_register_id: data.cash_register_id ?? "required",
        message: "Properties required",
      };
    }
    const aCashRegisterStatus = await CashRegisterStatus.findOne({
      status: true,
      cash_register_id: data.cash_register_id,
      "auth.id": data.auth.id,
    });
    return aCashRegisterStatus;
  }
  async openCashRegister(data: cashRegisterStatus): Promise<any> {
    if (data.auth.id === undefined || data.cash_register_id === undefined) {
      return {
        status: 404,
        auth: {
          id: data.auth.id ?? "required",
        },
        cash_register_id: data.cash_register_id ?? "required",
        message: "Properties required",
      };
    }
    const open = await CashRegisterStatus.create(data);
    return {
      status: 200,
      open,
    };
  }
  async closedCashRegister(data: status): Promise<any> {
    const close = await CashRegisterStatus.findOneAndUpdate(
      {
        status: true,
        cash_register_id: data.cash_register_id,
        "auth.id": data.auth.id,
      },
      {
        status: false,
        $set: {
          "details.close": {
            status: true,
            date: Date.now(),
          },
        },
      },
      { new: true }
    );
    return {
      status: 200,
      close,
    };
  }
}

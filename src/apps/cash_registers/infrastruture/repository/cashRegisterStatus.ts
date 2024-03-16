import { cashRegisterStatus } from "../../domain/entity/cashRegisterStatus";
import {
  cashRegisterStatusRepository,
  status,
} from "../../domain/repository/cashRegisterStatus";
import { CashRegisterStatus } from "../models/cashRegisterStatus";

export class CashRegisterStatusMongoRepository
  implements cashRegisterStatusRepository
{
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
      { ref: data.cash_register_status_ref, "auth.id": data.auth.id },
      {
        status: false,
        details: {
          close: {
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

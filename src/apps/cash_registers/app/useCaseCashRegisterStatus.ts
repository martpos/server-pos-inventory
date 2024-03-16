import { cashRegisterStatus } from "../domain/entity/cashRegisterStatus";
import {
  cashRegisterStatusRepository,
  status,
} from "../domain/repository/cashRegisterStatus";
import { cashRegisterStatusValue } from "../domain/values/cashRegisterStatus";

export class CashRegistersStatusUseCase {
  constructor(
    private readonly cashRegisterStatus: cashRegisterStatusRepository
  ) {}
  public UseGetCashRegistersStatus = async (auth: {
    auth: {
      id: string;
    };
  }) => {
    return await this.cashRegisterStatus.getCashRegistersStatus(auth);
  };
  public UseAGetCashRegisterStatus = async (data: status) => {
    return await this.cashRegisterStatus.getACashRegisterStatus(data);
  };
  public useOpenCashRegister = async (data: cashRegisterStatus) => {
    const value = new cashRegisterStatusValue(data);
    return await this.cashRegisterStatus.openCashRegister(value);
  };
  public useClosedCashRegister = async (data: status) => {
    return await this.cashRegisterStatus.closedCashRegister(data);
  };
}

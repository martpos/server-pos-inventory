import { Request, Response } from "express";
import { CashRegistersStatusUseCase } from "../../app/useCaseCashRegisterStatus";
import { cashRegisterStatus } from "../../domain/entity/cashRegisterStatus";
import { status } from "../../domain/repository/cashRegisterStatus";

export class CashRegisterStatusController {
  constructor(private useCase: CashRegistersStatusUseCase) {}
  public getCashRegistersStatus = async (req: Request, res: Response) => {
    const data = req.body;
    const cashRegistersStatus = await this.useCase.UseGetCashRegistersStatus(
      data
    );
    return res.json(cashRegistersStatus);
  };
  public getACashRegisterStatus = async (req: Request, res: Response) => {
    const data: status = req.body;
    const aCashRegisterStatus = await this.useCase.UseAGetCashRegisterStatus(
      data
    );
    return res.json(aCashRegisterStatus);
  };
  public openCashRegister = async (req: Request, res: Response) => {
    const data: cashRegisterStatus = req.body;
    const open = await this.useCase.useOpenCashRegister(data);
    return res.json(open);
  };
  public closedCashRegister = async (req: Request, res: Response) => {
    const data: status = req.body;
    const close = await this.useCase.useClosedCashRegister(data);
    return res.json(close);
  };
}

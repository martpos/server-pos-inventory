import { Request, Response } from "express";
import { CashRegistersUseCase } from "../../app/use-case";

export class CashRegisterController {
  constructor(private useCase: CashRegistersUseCase) {}
  public assignInventories = async (req: Request, res: Response) => {
    const box = await this.useCase.useAssignInventories(
      req.body.assign,
      req.body.cash_registers_id
    );
    return res.json(box);
  };
  public removeInventories = async (req: Request, res: Response) => {
    const box = await this.useCase.useRemoveInventories(
      req.body.assign,
      req.body.cash_registers_id
    );
    return res.json(box);
  };
  public getCashRegisters = async (req: Request, res: Response) => {
    const boxes = await this.useCase.useGetCashRegisters({
      id: req.params.auth,
    });
    return res.json({
      status: 204,
      boxes,
    });
  };
  public getACashRegisters = async (req: Request, res: Response) => {
    const box = await this.useCase.useGetACashRegisters(
      { id: req.params.auth },
      req.params.cash_registers_id
    );
    return res.json({
      status: 204,
      box,
    });
  };

  public createCashRegisters = async (req: Request, res: Response) => {
    await this.useCase.useCreateCashRegisters(req.body);
    return res.json({
      status: 200,
      message: "Cash register was successfully created",
    });
  };
  public updateCashRegisters = async (req: Request, res: Response) => {
    await this.useCase.useUpdateCashRegisters(
      req.body,
      req.body.cash_registers_id
    );
    return res.json({
      status: 200,
      message: "Cash register updated successfully",
    });
  };
  public deleteCashRegisters = async (req: Request, res: Response) => {
    await this.useCase.useDeleteCashRegisters(req.params.cash_registers_id);
    return res.json({
      status: 200,
      message: "Cash register delete successfully",
    });
  };
}

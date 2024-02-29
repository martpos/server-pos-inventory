import { Request, Response } from "express";
import { InventoryUseCase } from "../../app/use-case";

export class InventoryController {
  constructor(private useCase: InventoryUseCase) {}
  public getInventories = async (req: Request, res: Response) => {
    const { params, query } = req;
    const Inventory = await this.useCase.useGetInventories(params.create_by, {
      page: Number(query.page),
    });
    return res.json({
      status: 204,
      message: "Complete search inventory.",
      Inventory,
    });
  };
  public getAInventory = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory: any = await this.useCase.useGetAInventory(
      params.inventory_id,
      params.create_by
    );
    return res.json(Inventory);
  };
  public searchInventories = async (
    { query, params }: Request,
    res: Response
  ) => {
    const results = await this.useCase.useSearchInventories(
      String(query.search),
      String(params.create_by)
    );
    return res.json(results);
  };
  public createInventory = async ({ body }: Request, res: Response) => {
    const Inventory = await this.useCase.useCreateInventory(body);
    return res.json({
      status: 204,
      message: "New Inventory was created successfully",
      Inventory,
    });
  };
  public updateInventory = async ({ body }: Request, res: Response) => {
    const Inventory: any = await this.useCase.useUpdateInventory(
      body,
      body.inventory_id
    );
    return res.json({
      status: 204,
      message: "Inventory has been updated",
      uuid: Inventory.uuid,
    });
  };
  public deleteInventory = async ({ params }: Request, res: Response) => {
    const Inventory = await this.useCase.useDeleteInventory(
      params.inventory_id
    );
    return res.json(Inventory);
  };
}

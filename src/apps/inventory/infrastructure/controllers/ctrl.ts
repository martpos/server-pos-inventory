import { Request, Response } from "express";
import { InventoryUseCase } from "../../app/use-case";
import { Req } from "../../../../models";

export class InventoryController {
  constructor(private useCase: InventoryUseCase) {}
  public getInventories = async (req: Req, res: Response) => {
    const { query } = req;
    const inventory = await this.useCase.useGetInventories(req.user?.id!, {
      page: Number(query.page),
      limit: Number(query.limit),
    });
    return res.json({
      status: 204,
      message: "Complete search inventory.",
      inventory,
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
  public createInventory = async (req: Req, res: Response) => {
    try {
      const inventory = await this.useCase.useCreateInventory({
        ...req.body,
        create_by: req.user?.id,
      });
      return res.status(201).json({
        code: 201,
        message: "Inventory created successfully",
        inventory,
      });
    } catch (error: any) {
      return res.status(400).json({
        code: 400,
        type: "inventory",
        message: `${error.errors.name.path} is required`,
      });
    }
  };
  public updateInventory = async ({ body }: Request, res: Response) => {
    const inventory = await this.useCase.useUpdateInventory(
      body,
      body.inventory_id
    );
    return res.json({
      status: 204,
      message: "Inventory has been updated",
      inventory,
    });
  };
  public deleteInventory = async ({ params }: Request, res: Response) => {
    const inventory = await this.useCase.useDeleteInventory(
      params.inventory_id
    );
    return res.json({
      status: 204,
      message: "Inventory has been deleted",
      inventory,
    });
  };
}

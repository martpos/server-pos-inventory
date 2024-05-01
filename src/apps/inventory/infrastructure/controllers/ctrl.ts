import { Request, Response } from "express";
import { InventoryUseCase } from "../../app/use-case";
import { Req } from "../../../../models";
import { capitalizeFirstLetter } from "../../../../utilities";

export class InventoryController {
  constructor(private useCase: InventoryUseCase) {}
  public getInventories = async (req: Req, res: Response) => {
    const { query, user } = req;
    const inventory = await this.useCase.useGetInventories(user?.id!, {
      page: Number(query.page),
      limit: Number(query.limit),
    });
    return res.json({
      status: 204,
      message: "Complete search inventory.",
      inventory,
    });
  };

  public getAInventory = async (req: Req, res: Response) => {
    const { params, user } = req;

    if (params.id === undefined) {
      return res.status(403).json({
        code: 403,
        message: "Inventory ID is required",
        inventory: null,
      });
    }

    const inventory: any = await this.useCase.useGetAInventory(params.id);

    if (inventory === null) {
      return res.status(404).json({
        code: 404,
        message: "Inventory not found",
        inventory: null,
      });
    }

    if (inventory?.create_by !== user?.id!) {
      return res.status(401).json({
        code: 401,
        message: "Unauthorized access this inventory",
        inventory: null,
      });
    }

    return res.status(200).json({
      code: 200,
      message: "Inventory was obtained correctly",
      inventory,
    });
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
        name: capitalizeFirstLetter(req.body.name),
        description: req.body.description || null,
        create_by: req.user?.id!,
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
  public updateInventory = async ({ body, params }: Request, res: Response) => {
    const inventory = await this.useCase.useUpdateInventory(
      {
        name: capitalizeFirstLetter(body.name),
        description: body.description,
        create_by: body.create_by,
      },
      params.id
    );
    return res.json({
      code: 200,
      message: "Inventory has been updated",
      inventory,
    });
  };
  public deleteInventory = async ({ params }: Request, res: Response) => {
    const inventory = await this.useCase.useDeleteInventory(params.id);
    return res.json({
      code: 200,
      message: "Inventory has been deleted",
      inventory,
    });
  };
}

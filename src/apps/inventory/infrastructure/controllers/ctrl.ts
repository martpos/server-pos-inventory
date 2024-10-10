import { Request, Response } from 'express';
import { capitalizeFirstLetter } from '../../../../utilities';
import { InventoryUseCase } from '../../app/use-case';

export class InventoryController {
  constructor(private useCase: InventoryUseCase) {}
  public getMultipleInventories = async (req: Request, res: Response) => {
    const { auth, body } = req;
    const inventory = await this.useCase.useGetMultipleInventories(auth.id, body.ids);

    if (inventory === null) {
      return res.status(404).json({
        code: 404,
        message: 'No inventories found',
        inventory: null,
      });
    }

    return res.json({
      code: 204,
      message: 'Complete search inventory.',
      inventory,
    });
  };

  public getInventories = async (req: Request, res: Response) => {
    const { query, auth } = req;
    const inventory = await this.useCase.useGetInventories(auth.id, {
      page: Number(query.page),
      limit: Number(query.limit),
    });

    if (inventory === null) {
      return res.status(404).json({
        code: 404,
        message: 'No inventories found',
        inventory: null,
      });
    }

    return res.json({
      code: 204,
      message: 'Complete search inventory.',
      inventory,
    });
  };

  public getAInventory = async (req: Request, res: Response) => {
    const { params, auth } = req;

    if (params.id === undefined) {
      return res.status(403).json({
        code: 403,
        message: 'Inventory ID is required',
        inventory: null,
      });
    }

    const inventory: any = await this.useCase.useGetAInventory(params.id);

    if (inventory === null) {
      return res.status(404).json({
        code: 404,
        message: 'Inventory not found',
        inventory: null,
      });
    }

    if (inventory?.create_by !== auth.id) {
      return res.status(401).json({
        code: 401,
        message: 'Unauthorized access this inventory',
        inventory: null,
      });
    }

    return res.status(200).json({
      code: 200,
      message: 'Inventory was obtained correctly',
      inventory,
    });
  };

  public searchInventories = async (req: Request, res: Response) => {
    try {
      const { query, auth } = req;
      const results = await this.useCase.useSearchInventories(query.search as string, auth.id);
      return res.json(results);
    } catch (error) {
      return res.json({ results: null });
    }
  };
  public createInventory = async (req: Request, res: Response) => {
    try {
      const inventory = await this.useCase.useCreateInventory({
        name: capitalizeFirstLetter(req.body.name),
        description: req.body.description || null,
        create_by: req.auth.id,
      });
      return res.status(201).json({
        code: 201,
        message: 'Inventory created successfully',
        inventory,
      });
    } catch (error: any) {
      return res.status(400).json({
        code: 400,
        type: 'inventory',
        message: `${error.errors.name.path} is required`,
      });
    }
  };
  public updateInventory = async ({ body, params }: Request, res: Response) => {
    const inventory = await this.useCase.useUpdateInventory(
      {
        name: capitalizeFirstLetter(body.name),
        description: body.description || null,
        create_by: body.create_by,
      },
      params.id,
    );
    return res.json({
      code: 200,
      message: 'Inventory has been updated',
      inventory,
    });
  };
  public deleteInventory = async ({ params, auth }: Request, res: Response) => {
    const inventory = await this.useCase.useDeleteInventory(auth.id, params.id);
    return res.json({
      code: 200,
      message: 'Inventory has been deleted',
      inventory,
    });
  };
}

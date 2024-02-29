import { Request, Response } from "express";
import { FoldersUseCase } from "../../app/useCase";

export class FolderController {
  constructor(private useCase: FoldersUseCase) {}
  public getFolders = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory = await this.useCase.useGetFolders(params.create_by);
    return res.json(Inventory);
  };
  public getAFolder = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory = await this.useCase.useGetAFolder(
      params.folder_id,
      params.create_by
    );
    return res.json(Inventory);
  };
  public getInventoryFolders = async (req: Request, res: Response) => {
    const { params, query } = req;
    const Inventory = await this.useCase.useGetInventoryFolders(
      params.inventory_id,
      params.create_by,
      {
        page: Number(query.page),
      }
    );
    return res.json(Inventory);
  };
  public getForAnInventoryFolder = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory = await this.useCase.useGetForAnInventoryFolder(
      params.folder_uuid,
      params.create_by,
      params.inventory_id
    );
    return res.json(Inventory);
  };
  public searchInventoryFolders = async (
    { query, params }: Request,
    res: Response
  ) => {
    const results = await this.useCase.useSearchInventoryFolders(
      String(query.search),
      String(params.create_by),
      String(params.inventory_id)
    );
    return res.json(results);
  };
  public searchFolders = async ({ query, params }: Request, res: Response) => {
    const results = await this.useCase.useSearchFolders(
      String(query.search),
      String(params.create_by)
    );
    return res.json(results);
  };
  public createFolder = async ({ body }: Request, res: Response) => {
    const Inventory = await this.useCase.useCreate(body);
    return res.json(Inventory);
  };
  public updateFolder = async ({ body }: Request, res: Response) => {
    const Inventory = await this.useCase.useUpdate(body, body.folder_id);
    return res.json(Inventory);
  };
  public deleteFolder = async ({ params }: Request, res: Response) => {
    const Inventory = await this.useCase.useDelete(params.folder_id);
    return res.json(Inventory);
  };
  public deleteInventoryFolder = async ({ params }: Request, res: Response) => {
    const data = await this.useCase.useDeleteInventoryFolders(
      params.inventory_id,
      params.create_by
    );
    return res.json(data);
  };
}

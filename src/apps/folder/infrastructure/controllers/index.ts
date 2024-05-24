import { Request, Response } from "express";
import { FoldersUseCase } from "../../app/useCase";
import { Req } from "../../../../models";
import { capitalizeFirstLetter } from "../../../../utilities";

export class FolderController {
  constructor(private useCase: FoldersUseCase) {}
  public getFolders = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory = await this.useCase.useGetFolders(params.create_by);
    return res.json(Inventory);
  };

  public getAFolder = async (req: Req, res: Response) => {
    const { params, user } = req;
    const folder = await this.useCase.useGetAFolder(
      params.folder_id,
      user?.id!
    );

    if (folder === null) {
      return res.status(404).json({
        code: 404,
        message: "Folder Not Found",
        folder: null,
      });
    }
    if (folder?.create_by !== user?.id!) {
      return res.status(401).json({
        code: 401,
        message: "Cannot view the contents of a private inventory",
        folder: null,
      });
    }
    return res.status(200).json({
      code: 200,
      message: "Found folder",
      folder,
    });
  };

  public getInventoryFolders = async (req: Req, res: Response) => {
    const { params, query, user } = req;
    const folders = await this.useCase.useGetInventoryFolders(
      params.inventory_id,
      {
        page: Number(query.page),
        limit: Number(query.limit),
      }
    );

    if (folders.totalDocs === 0) {
      return res.status(200).json({
        code: 200,
        message: "No Folders Created",
        folders,
      });
    }

    if (folders?.docs[0]?.create_by !== user?.id!) {
      return res.status(401).json({
        code: 401,
        message: "Cannot view the contents of a private inventory",
        folders: null,
      });
    }

    return res.json({
      code: 200,
      message: `Inventory folders ${params.inventory_id}`,
      folders,
    });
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

  public searchInventoryFolders = async (req: Req, res: Response) => {
    const { query, params, user } = req;
    const folders = await this.useCase.useSearchInventoryFolders(
      String(query.search),
      user?.id!,
      params.inventory_id
    );
    return res.json({
      code: 200,
      message: "Result was successfully",
      folders,
    });
  };

  public searchFolders = async ({ query, params }: Request, res: Response) => {
    const results = await this.useCase.useSearchFolders(
      String(query.search),
      String(params.create_by)
    );
    return res.json(results);
  };
  public createFolder = async ({ body, user }: Req, res: Response) => {
    try {
      const folder = await this.useCase.useCreate({
        name: capitalizeFirstLetter(body.name),
        description: body.description || null,
        inventory_id: body.inventory_id,
        create_by: user?.id!,
      });

      return res.status(201).json({
        code: 201,
        message: "Folder created successfully",
        folder,
      });
    } catch (error: any) {
      return res.status(400).json({
        code: 400,
        type: "folder",
        message: `${error.errors.name.path} is required`,
      });
    }
  };

  public updateFolder = async (req: Req, res: Response) => {
    const { body, user } = req;

    const folder = await this.useCase.useUpdate(
      {
        name: body.name,
        description: body.description,
        create_by: user?.id!,
        inventory_id: body.inventory_id,
      },
      body.folder_id
    );

    return res.json({
      code: 200,
      message: "Folder updated successfully",
      folder,
    });
  };

  public deleteFolder = async ({ params }: Request, res: Response) => {
    const folder = await this.useCase.useDelete(params.folder_id);
    return res.json({
      code: 200,
      message: "Folder has been deleted",
      folder,
    });
  };
  public deleteInventoryFolder = async (
    { params, user }: Req,
    res: Response
  ) => {
    const folders = await this.useCase.useDeleteInventoryFolders(
      params.inventory_id,
      user?.id!
    );
    return res.json({
      code: 200,
      message: `${folders.deletedCount} folders were deleted`,
      folders,
    });
  };
}

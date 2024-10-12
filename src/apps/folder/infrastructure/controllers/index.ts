import { Request, Response } from 'express';
import { FoldersUseCase } from '../../app/useCase';
import { capitalizeFirstLetter } from '../../../../utilities';

export class FolderController {
  constructor(private useCase: FoldersUseCase) {}
  public getFolders = async (req: Request, res: Response) => {
    const { params } = req;
    const Inventory = await this.useCase.useGetFolders(params.create_by);
    return res.json(Inventory);
  };

  public getAFolder = async (req: Request, res: Response) => {
    const { params, auth } = req;
    const folder = await this.useCase.useGetAFolder(params.folder_id, auth.id);

    if (folder === null) {
      return res.status(404).json({
        code: 404,
        message: 'Folder Not Found',
        folder: null,
      });
    }
    if (folder?.create_by !== auth.id) {
      return res.status(401).json({
        code: 401,
        message: 'Cannot view the contents of a private inventory',
        folder: null,
      });
    }
    return res.status(200).json({
      code: 200,
      message: 'Found folder',
      folder,
    });
  };

  public getInventoryFolders = async (req: Request, res: Response) => {
    const { params, query, auth } = req;
    const folders = await this.useCase.useGetInventoryFolders(params.inventory_id, {
      page: Number(query.page),
      limit: Number(query.limit),
    });

    if (folders.totalDocs === 0) {
      return res.status(200).json({
        code: 200,
        message: 'No Folders Created',
        folders,
      });
    }

    if (folders?.docs[0]?.create_by !== auth.id) {
      return res.status(401).json({
        code: 401,
        message: 'Cannot view the contents of a private inventory',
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
      params.inventory_id,
    );
    return res.json(Inventory);
  };

  public searchInventoryFolders = async (req: Request, res: Response) => {
    const { query, params, auth } = req;
    const folders = await this.useCase.useSearchInventoryFolders(
      String(query.search),
      auth.id,
      params.inventory_id,
    );
    return res.json({
      code: 200,
      message: 'Result was successfully',
      folders,
    });
  };

  public searchFolders = async ({ query, params }: Request, res: Response) => {
    const results = await this.useCase.useSearchFolders(
      String(query.search),
      String(params.create_by),
    );
    return res.json(results);
  };
  public createFolder = async ({ body, auth }: Request, res: Response) => {
    try {
      const folder = await this.useCase.useCreate({
        name: capitalizeFirstLetter(body.name),
        description: body.description || null,
        inventory_id: body.inventory_id,
        create_by: auth.id,
      });

      return res.status(201).json({
        code: 201,
        message: 'Folder created successfully',
        folder,
      });
    } catch (error: any) {
      return res.status(400).json({
        code: 400,
        type: 'folder',
        message: `${error.errors.name.path} is required`,
      });
    }
  };

  public updateFolder = async (req: Request, res: Response) => {
    const { body, auth } = req;

    const folder = await this.useCase.useUpdate(
      {
        name: body.name,
        description: body.description,
        create_by: auth.id,
        inventory_id: body.inventory_id,
      },
      body.folder_id,
    );

    return res.json({
      code: 200,
      message: 'Folder updated successfully',
      folder,
    });
  };

  public deleteFolder = async ({ params, auth }: Request, res: Response) => {
    const folder = await this.useCase.useDelete(auth.id, params.folder_id);
    return res.json({
      code: 200,
      message: 'Folder has been deleted',
      folder,
    });
  };
  public deleteInventoryFolder = async ({ params, auth }: Request, res: Response) => {
    const folders = await this.useCase.useDeleteInventoryFolders(params.inventory_id, auth.id);
    return res.json({
      code: 200,
      message: `${folders.deletedCount} folders were deleted`,
      folders,
    });
  };
}

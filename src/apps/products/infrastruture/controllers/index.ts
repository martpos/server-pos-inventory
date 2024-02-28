import { Request, Response } from "express";
import { ProductUseCase } from "../../app/useCase";

export class ProductControllers {
  constructor(private useCase: ProductUseCase) {}
  public searchFolders = async ({ query, params }: Request, res: Response) => {
    const results = await this.useCase.useSearchProduct(
      String(query.search),
      String(params.create_by),
      String(params.folder_id)
    );
    return res.json(results);
  };

  public searchAllProducts = async (req: Request, res: Response) => {
    const { body, params } = req;
    const Products = await this.useCase.useSearchAllProducts(body.create_by, {
      page: Number(params.page),
    });
    return res.json(Products);
  };
  public searchInventoryProducts = async (req: Request, res: Response) => {
    const { body, params } = req;
    const Products = await this.useCase.useSearchInventoryProducts(
      body.create_by,
      body.inventory_id,
      {
        page: Number(params.page),
      }
    );
    return res.json(Products);
  };
  public searchFolderProducts = async (req: Request, res: Response) => {
    const { body, params } = req;
    const Products = await this.useCase.useSearchFolderProducts(
      body.folder_uuid,
      body.create_by,
      {
        page: Number(params.page),
      }
    );
    return res.json(Products);
  };
  public searchAProduct = async (req: Request, res: Response) => {
    const { body } = req;
    const Products = await this.useCase.useSearchAProduct(
      body.product_uuid,
      body.create_by
    );
    return res.json(Products);
  };
  public createProduct = async ({ body }: Request, res: Response) => {
    const Product = await this.useCase.useCreateProduct(body);
    return res.json(Product);
  };
  public updateProduct = async ({ body }: Request, res: Response) => {
    const Product = await this.useCase.useUpdateProduct(
      body,
      body.product_uuid
    );
    return res.json(Product);
  };
  public deleteProduct = async ({ params }: Request, res: Response) => {
    const Product = await this.useCase.useDeleteProduct(params.product_uuid);
    return res.json(Product);
  };
  public deleteFolderProduct = async ({ body }: Request, res: Response) => {
    const data = await this.useCase.useDeleteFolderProduct(
      body.folder_uuid,
      body.create_by
    );
    return res.json(data);
  };
  public deleteInventoryProduct = async ({ body }: Request, res: Response) => {
    const data = await this.useCase.useDeleteInventoryProduct(
      body.inventory_id,
      body.create_by
    );
    return res.json(data);
  };
}

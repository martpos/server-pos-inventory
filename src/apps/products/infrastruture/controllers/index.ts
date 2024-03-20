import { Request, Response } from "express";
import { ProductUseCase } from "../../app/useCase";

export class ProductControllers {
  constructor(private useCase: ProductUseCase) {}
  public getProducts = async (req: Request, res: Response) => {
    const { params, query } = req;
    const Products = await this.useCase.useGetProducts(params.create_by, {
      page: Number(query.page),
    });
    return res.json(Products);
  };
  public getProductsFromInventories = async (req: Request, res: Response) => {
    const Products = await this.useCase.useGetProductsFromInventories(
      req.body.data
    );
    return res.json(Products);
  };

  public getAProduct = async (req: Request, res: Response) => {
    const { params } = req;
    const Products = await this.useCase.useGetAProduct(
      params.product_id,
      params.create_by
    );
    return res.json(Products);
  };
  public getFolderProducts = async (req: Request, res: Response) => {
    const { params, query } = req;
    const Products = await this.useCase.useGetFolderProducts(
      params.folder_id,
      params.create_by,
      {
        page: Number(query.page),
      }
    );
    return res.json(Products);
  };
  public getInventoryProducts = async (req: Request, res: Response) => {
    const { params, query } = req;
    const Products = await this.useCase.useGetInventoryProducts(
      params.create_by,
      params.inventory_id,
      {
        page: Number(query.page),
      }
    );
    return res.json(Products);
  };
  public searchFolderProducts = async (
    { query, params }: Request,
    res: Response
  ) => {
    const results = await this.useCase.useSearchFolderProducts(
      String(query.search),
      String(params.create_by),
      String(params.folder_id)
    );
    return res.json(results);
  };
  public searchInventoryProducts = async (
    { query, params }: Request,
    res: Response
  ) => {
    const results = await this.useCase.useSearchInventoryProducts(
      String(query.search),
      String(params.create_by),
      String(params.inventory_id)
    );
    return res.json(results);
  };
  public searchProducts = async ({ query, params }: Request, res: Response) => {
    const results = await this.useCase.useSearchProducts(
      String(query.search),
      String(params.create_by)
    );
    return res.json(results);
  };
  public createProduct = async ({ body }: Request, res: Response) => {
    const Product = await this.useCase.useCreateProduct(body);
    return res.json(Product);
  };
  public updateProduct = async ({ body }: Request, res: Response) => {
    const Product = await this.useCase.useUpdateProduct(body, body.product_id);
    return res.json(Product);
  };
  public deleteProduct = async ({ params }: Request, res: Response) => {
    const Product = await this.useCase.useDeleteProduct(params.product_id);
    return res.json(Product);
  };
  public deleteFolderProduct = async ({ params }: Request, res: Response) => {
    const data = await this.useCase.useDeleteFolderProduct(
      params.folder_id,
      params.create_by
    );
    return res.json(data);
  };
  public deleteInventoryProduct = async (
    { params }: Request,
    res: Response
  ) => {
    const data = await this.useCase.useDeleteInventoryProduct(
      params.inventory_id,
      params.create_by
    );
    return res.json(data);
  };
}

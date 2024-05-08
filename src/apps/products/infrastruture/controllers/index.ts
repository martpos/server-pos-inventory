import { Request, Response } from "express";
import { ProductUseCase } from "../../app/useCase";
import { Req } from "../../../../models";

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
  public getFolderProducts = async (req: Req, res: Response) => {
    const { params, query, user } = req;
    const products = await this.useCase.useGetFolderProducts(
      params.folder_id,
      user?.id!,
      {
        page: Number(query.page),
        limit: Number(query.limit),
      }
    );
    if (products.docs.length === 0) {
      return res.status(200).json({
        code: 200,
        message: "No Products Created",
        products,
      });
    }

    if (products.docs[0]?.create_by !== user?.id!) {
      return res.status(401).json({
        code: 401,
        message: "Cannot view the contents of a private inventory",
        products: null,
      });
    }

    return res.json({
      code: 200,
      message: `Folder products ${params.folder_id}`,
      products,
    });
  };
  public getInventoryProducts = async (req: Req, res: Response) => {
    const { params, query, user } = req;
    const products = await this.useCase.useGetInventoryProducts(
      params.create_by,
      params.inventory_id,
      {
        page: Number(query.page),
        limit: Number(query.limit),
      }
    );

    if (products.docs.length === 0) {
      return res.status(200).json({
        code: 200,
        message: "No Products Created",
        products,
      });
    }

    if (products.docs[0]?.create_by !== user?.id!) {
      return res.status(401).json({
        code: 401,
        message: "Cannot view the contents of a private inventory",
        products: null,
      });
    }

    return res.json({
      code: 200,
      message: `Inventory products ${params.inventory_id}`,
      products,
    });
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
  public createProduct = async ({ body, user }: Req, res: Response) => {
    const product = await this.useCase.useCreateProduct({
      ...body,
      description: body.description || null,
      initial_cost: body.initial_cost || 0,
      create_by: user?.id!,
    });
    return res.status(201).json({
      code: 201,
      message: "Product created successfully",
      product,
    });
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
  public deleteInventoryProduct = async (req: Req, res: Response) => {
    const { params, user } = req;
    const deletedProducts = await this.useCase.useDeleteInventoryProduct(
      params.inventory_id,
      user?.id!
    );
    return res.json({
      deletedProducts,
    });
  };
}

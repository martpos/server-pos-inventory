import { Product } from "../domain/entity";
import { ProductRepository } from "../domain/repository";
import { ProductValue } from "../domain/value";

export class ProductUseCase {
  constructor(private readonly Products: ProductRepository) {}

  public useGetProducts = async (
    create_by: string,
    paginate: { page: number }
  ) => {
    return await this.Products.getProducts(
      create_by,
      (paginate = { page: paginate.page })
    );
  };
  public useGetAProduct = async (product_id: string, create_by: string) => {
    return await this.Products.getAProduct(product_id, create_by);
  };
  public useGetProductsFromInventories = async (
    data: {
      inventory_id: string;
    }[]
  ) => {
    return await this.Products.getProductsFromInventories(data);
  };
  public useGetInventoryProducts = async (
    create_by: string,
    inventory_id: string,
    paginate: { page: number }
  ) => {
    return await this.Products.getInventoryProducts(
      create_by,
      inventory_id,
      (paginate = { page: paginate.page })
    );
  };
  public useGetFolderProducts = async (
    folder_id: string,
    create_by: string,
    paginate: { page: number }
  ) => {
    return await this.Products.getFolderProducts(
      folder_id,
      create_by,
      (paginate = { page: paginate.page })
    );
  };
  public useSearchFolderProducts = async (
    query: string,
    create_by: string,
    folder_id: string
  ) => {
    const search = await this.Products.searchFolderProducts(
      query,
      create_by,
      folder_id
    );
    return search;
  };
  public useSearchInventoryProducts = async (
    query: string,
    create_by: string,
    inventory_id: string
  ) => {
    const search = await this.Products.searchInventoryProducts(
      query,
      create_by,
      inventory_id
    );
    return search;
  };
  public useSearchProducts = async (query: string, create_by: string) => {
    const search = await this.Products.searchProducts(query, create_by);
    return search;
  };
  public useCreateProduct = async (productData: Product) => {
    const data = new ProductValue(productData);
    return await this.Products.createProduct(data);
  };
  public useUpdateProduct = async (
    productData: Product,
    product_id: string
  ) => {
    return await this.Products.updateProduct(productData, product_id);
  };
  public useDeleteProduct = async (product_id: string) => {
    return await this.Products.deleteProduct(product_id);
  };
  public useDeleteFolderProduct = async (
    folder_id: string,
    create_by: string
  ) => {
    return await this.Products.deleteFolderProduct(folder_id, create_by);
  };
  public useDeleteInventoryProduct = async (
    inventory_id: string,
    create_by: string
  ) => {
    return await this.Products.deleteInventoryProduct(inventory_id, create_by);
  };
}

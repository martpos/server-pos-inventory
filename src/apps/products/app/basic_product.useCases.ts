import {
  BasicProductValue,
  CreateBasicProduct,
  UpdateBasicProduct,
} from "../domain";
import { BasicProductRepository } from "../domain/basic_product/basic_product.repository";

export class BasicProductUseCase {
  constructor(private readonly repo: BasicProductRepository) {}

  public getABasicProduct = async (product_id: string, create_by: string) => {
    return await this.repo.getABasicProduct(product_id, create_by);
  };
  public getManyBasicProductsFromAnInventory = async (
    inventory_id: string,
    create_by: string
  ) => {
    return await this.repo.getManyBasicProductsFromAnInventory(
      inventory_id,
      create_by
    );
  };
  public getManyBasicProductsFromAnFolder = async (
    folder_id: string,
    create_by: string
  ) => {
    return await this.repo.getManyBasicProductsFromAnFolder(
      folder_id,
      create_by
    );
  };
  public createBasicProduct = async (product: CreateBasicProduct) => {
    const value = new BasicProductValue(product);
    return await this.repo.createBasicProduct(value);
  };
  public updateBasicProduct = async (
    product_id: string,
    create_by: string,
    product: UpdateBasicProduct
  ) => {
    return await this.repo.updateBasicProduct(product_id, create_by, product);
  };
  public deleteBasicProduct = async (product_id: string, create_by: string) => {
    return await this.repo.deleteBasicProduct(product_id, create_by);
  };
  public deleteManyBasicProductsFromAnFolder = async (
    folder_id: string,
    create_by: string
  ) => {
    return await this.repo.deleteManyBasicProductsFromAnFolder(
      folder_id,
      create_by
    );
  };
  public deleteManyBasicProductsFromAnInventory = async (
    inventory_id: string,
    create_by: string
  ) => {
    return await this.repo.deleteManyBasicProductsFromAnInventory(
      inventory_id,
      create_by
    );
  };
}

import {
  BasicProductEntity,
  CreateBasicProduct,
  GetManyBasicProductsResponse,
  UpdateBasicProduct,
} from "./basic_product.entity";

interface Get {
  getABasicProduct(
    product_id: string,
    create_by: string
  ): Promise<BasicProductEntity | null>;
  getManyBasicProductsFromAnInventory(
    inventory_id: string,
    create_by: string
  ): Promise<GetManyBasicProductsResponse | null>;
  getManyBasicProductsFromAnFolder(
    folder_id: string,
    create_by: string
  ): Promise<GetManyBasicProductsResponse | null>;
}

interface Cud {
  createBasicProduct(
    product: CreateBasicProduct
  ): Promise<BasicProductEntity | null>;
  updateBasicProduct(
    product_id: string,
    create_by: string,
    product: UpdateBasicProduct
  ): Promise<BasicProductEntity | null>;
  deleteBasicProduct(
    product_id: string,
    create_by: string
  ): Promise<BasicProductEntity | null>;
  deleteManyBasicProductsFromAnFolder(
    folder_id: string,
    create_by: string
  ): Promise<BasicProductEntity | null>;
  deleteManyBasicProductsFromAnInventory(
    inventory_id: string,
    create_by: string
  ): Promise<BasicProductEntity | null>;
}

export interface BasicProductRepository extends Cud, Get {}

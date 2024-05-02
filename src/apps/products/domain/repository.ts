import { Product } from "./entity";

export interface paginate {
  page: number;
  limit: number;
}

interface get {
  getProducts(create_by: string, paginate: { page: number }): Promise<any>;
  getAProduct(product_id: string, create_by: string): Promise<any>;
  getInventoryProducts(
    create_by: string,
    inventory_id: string,
    paginate: paginate
  ): Promise<any>;
  getProductsFromInventories: (
    data: {
      inventory_id: string;
    }[]
  ) => Promise<any>;
  getFolderProducts(
    folder_id: string,
    create_by: string,
    paginate: paginate
  ): Promise<any>;
}

interface search {
  searchProducts(query: string, create_by: string): Promise<any>;
  searchFolderProducts(
    query: string,
    create_by: string,
    folder_id: string
  ): Promise<any>;
  searchInventoryProducts(
    query: string,
    create_by: string,
    inventory_id: string
  ): Promise<any>;
}

export interface ProductRepository extends get, search {
  createProduct(productData: Product): Promise<any>;
  updateProduct(productData: Product, product_id: string): Promise<any>;
  deleteProduct(product_id: string): Promise<any>;
  deleteFolderProduct(folder_id: string, create_by: string): Promise<any>;
  deleteInventoryProduct(inventory_id: string, create_by: string): Promise<any>;
}

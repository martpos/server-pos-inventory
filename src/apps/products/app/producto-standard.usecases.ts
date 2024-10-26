import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../models';
import {
  CreateProductStandardType,
  DecreaseQuantityProduct,
  DeleteManyProductsResponse,
  DocumentDecreaseQuantityProductResponse,
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
  EditProductStandard,
  ProductStandardRepository,
  ProductStandardValue,
} from '../domain';

export class ProductStandardUseCases {
  constructor(private readonly repo: ProductStandardRepository) {}

  public getProductStandardByID = async (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> => {
    return await this.repo.getProductStandardByID(account_id, product_id, options);
  };

  public getProductsStandardByFolderID = async (
    account_id: string,
    folder_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> => {
    return await this.repo.getProductsStandardByFolderID(account_id, folder_id, options);
  };

  public getProductsFromMultipleInventories = async (
    account_id: string,
    inventories_id: string[] | undefined,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> => {
    return await this.repo.getProductsFromMultipleInventories(account_id, inventories_id, options);
  };

  public getProductsStandardByInventoryID = async (
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> => {
    return await this.repo.getProductsStandardByInventoryID(account_id, inventory_id, options);
  };

  public createProductStandard = async (
    product: CreateProductStandardType,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> => {
    const value = new ProductStandardValue(product);
    return await this.repo.createProductStandard(value, options);
  };

  public updateProductStandard = async (
    account_id: string,
    product_id: string,
    product: EditProductStandard,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> => {
    return await this.repo.updateProductStandard(account_id, product_id, product, options);
  };

  public decreaseQuantityProductStandards = async (
    account_id: string,
    decrease_products: DecreaseQuantityProduct[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentDecreaseQuantityProductResponse>> => {
    return await this.repo.decreaseQuantityProductStandards(account_id, decrease_products, options);
  };

  public deleteProductStandard = async (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> => {
    return await this.repo.deleteProductStandard(account_id, product_id, options);
  };

  public deleteProductStandardsByEntity = async (
    account_id: string,
    entity: 'folder' | 'inventory',
    entity_id: string,
  ): Promise<ResponseDataDocument<DeleteManyProductsResponse | null>> => {
    return await this.repo.deleteProductStandardsByEntity(account_id, entity, entity_id);
  };
}

import {
  OptionsDocumentResponse,
  ResponseDataDocument,
  OptionsPaginationResponse,
  ResponseDataPagination,
} from '../../../../models';
import {
  CreateProductStandardType,
  DecreaseQuantityProduct,
  DeleteManyProductsResponse,
  DocumentDecreaseQuantityProductResponse,
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
  EditProductStandard,
} from './standard.entity';

export interface ProductStandardRepository {
  getProductStandardByID(
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  getProductsStandardByFolderID(
    account_id: string,
    folder_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;
  getProductsFromMultipleInventories(
    account_id: string,
    inventories_id: string[] | undefined,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;
  getProductsStandardByInventoryID(
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;
  createProductStandard(
    product: CreateProductStandardType,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  updateProductStandard(
    account_id: string,
    product_id: string,
    product: EditProductStandard,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  decreaseQuantityProductStandards(
    account_id: string,
    decrease_products: DecreaseQuantityProduct[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentDecreaseQuantityProductResponse>>;
  deleteProductStandard(
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  deleteProductStandardsByEntity(
    account_id: string,
    entity: 'folder' | 'inventory',
    entity_id: string,
  ): Promise<ResponseDataDocument<DeleteManyProductsResponse | null>>;
}

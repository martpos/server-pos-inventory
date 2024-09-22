import {
  OptionsDocumentResponse,
  ResponseDataDocument,
  OptionsPaginationResponse,
  ResponseDataPagination,
} from '../../../../models';
import {
  CreateProductStandardType,
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
  EditProductStandardType,
} from './standard.entity';

export interface ProductStandardRepository {
  getProductStandardByID: (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;

  getProductsStandardByFolderID: (
    account_id: string,
    folder_id: string,
    options: OptionsPaginationResponse,
  ) => Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;

  getProductsStandardByInventoryID: (
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ) => Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;

  createProductStandard: (
    product: CreateProductStandardType,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;

  updateProductStandard: (
    account_id: string,
    product_id: string,
    product: EditProductStandardType,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;

  deleteProductStandard: (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
}

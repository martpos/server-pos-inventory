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
  getProductByID: (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  getProductsByFolderID: (
    account_id: string,
    folder_id: string,
    options: OptionsPaginationResponse,
  ) => Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;
  getProductsByInventoryID: (
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ) => Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>>;
  createProduct: (
    product: CreateProductStandardType,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  updateProduct: (
    account_id: string,
    product_id: string,
    product: EditProductStandardType,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
  deleteProduct: (
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ) => Promise<ResponseDataDocument<DocumentProductStandardResponse>>;
}

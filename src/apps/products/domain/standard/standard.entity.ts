import fileUpload from 'express-fileupload';

// Definitions
export interface ProductStandardImage {
  url: string;
  id: string;
}

export interface ProductStandardTemporaryDiscount {
  discount_amount: number;
  expiration_date: Date;
}

export enum ProductStandardStatus {
  ACTIVE = 'active',
  DISCONTINUED = 'discontinued',
}

export interface ProductStandardEntity {
  mmid: string;
  ref: string;
  name: string;
  category?: string | null;
  initial_price: number;
  iva: number;
  final_price: number;
  final_price_plus_iva: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  description?: string | null;
  temporary_discount?: ProductStandardTemporaryDiscount | null;
  main_image: ProductStandardImage | null;
  additional_images: ProductStandardImage[] | null;
  status: ProductStandardStatus;
  additional_fees: number;
  folder_id: string;
  inventory_id: string;
  account_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface DecreaseQuantityProduct {
  mmid: string;
  decrease_quantity: number;
}

// Operations

export interface DocumentDecreaseQuantityProductResponse {
  acknowledged: boolean;
  matched_count: number;
  modified_count: number;
  upserted_count: number;
}

export type ProductStandardCreateFields =
  | 'name'
  | 'description'
  | 'initial_price'
  | 'final_price'
  | 'final_price_plus_iva'
  | 'iva'
  | 'available_quantity'
  | 'low_stock_threshold'
  | 'barcode'
  | 'temporary_discount'
  | 'additional_fees'
  | 'folder_id'
  | 'inventory_id'
  | 'account_id'
  | 'category'
  | 'additional_images'
  | 'main_image';

export type CreateProductStandardType = Pick<ProductStandardEntity, ProductStandardCreateFields>;

export interface UpdatedMainImageProductStandard {
  main_image_file: fileUpload.UploadedFile | fileUpload.UploadedFile[] | undefined;
  main_image_id: string | null;
  type_action_image: 'remove' | 'upload';
}

export interface EditProductStandard {
  name: string;
  description: string | null;
  initial_price: number;
  final_price: number;
  iva: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  temporary_discount: ProductStandardTemporaryDiscount | null;
  additional_fees?: number;
  category: string | null;
  main_image?: UpdatedMainImageProductStandard;
}

export type DocumentProductStandardResponse = Partial<
  Omit<ProductStandardEntity, 'account_id' | 'ref'>
>;

export type DocumentPaginationProductStandardResponse = Partial<
  Pick<
    ProductStandardEntity,
    | 'name'
    | 'category'
    | 'available_quantity'
    | 'barcode'
    | 'final_price'
    | 'final_price_plus_iva'
    | 'iva'
    | 'created_at'
    | 'mmid'
    | 'status'
    | 'folder_id'
    | 'inventory_id'
    | 'initial_price'
    | 'main_image'
    | 'low_stock_threshold'
  >
>;

export interface DeleteManyProductsResponse {
  deleted_count: number;
  acknowledged: boolean;
}

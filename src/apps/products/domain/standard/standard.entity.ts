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
  Active = 'active',
  Discontinued = 'discontinued',
}

export interface ProductStandardEntity {
  mmid: string;
  ref: string;
  name: string;
  category: string;
  initial_price: number;
  iva: number;
  final_price: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  description: string | null;
  temporary_discount: ProductStandardTemporaryDiscount | null;
  main_image: ProductStandardImage;
  additional_images: ProductStandardImage[];
  status: ProductStandardStatus;
  additional_fees: number | null;
  folder_id: string;
  inventory_id: string;
  account_id: string;
  created_at: Date;
  updated_at: Date;
}

// Operations
export type ProductStandardCreateFields =
  | 'name'
  | 'description'
  | 'initial_price'
  | 'final_price'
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

export type ProductStandardEditFields =
  | 'name'
  | 'description'
  | 'initial_price'
  | 'final_price'
  | 'iva'
  | 'available_quantity'
  | 'low_stock_threshold'
  | 'barcode'
  | 'temporary_discount'
  | 'additional_fees'
  | 'category'
  | 'additional_images'
  | 'main_image';

export type CreateProductStandardType = Pick<ProductStandardEntity, ProductStandardCreateFields>;

export type EditProductStandardType = Partial<
  Pick<ProductStandardEntity, ProductStandardEditFields>
>;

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

export type ProductStandardSelectParamsRequest = ProductStandardCreateFields;

export type ProductStandardSortParamsRequest =
  | 'created_at'
  | 'updated_at'
  | 'final_price'
  | 'initial_price'
  | 'available_quantity'
  | 'low_stock_threshold'
  | 'iva';

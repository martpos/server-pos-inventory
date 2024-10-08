import {
  CreateProductStandardType,
  ProductStandardEntity,
  ProductStandardImage,
  ProductStandardStatus,
  ProductStandardTemporaryDiscount,
} from './standard.entity';
import { mid } from '@mart-dev/id';

export class ProductStandardValue implements ProductStandardEntity {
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

  constructor(data: CreateProductStandardType) {
    this.mmid = mid({ prefix: 'pdst_', length: 32 });
    this.ref = mid({ prefix: 'ref_', length: 32 });
    this.name = data.name;
    this.category = data.category;
    this.initial_price = data.initial_price;
    this.iva = data.iva;
    this.final_price = data.final_price;
    this.available_quantity = data.available_quantity;
    this.low_stock_threshold = data.low_stock_threshold;
    this.barcode = data.barcode;
    this.description = data.description || null;
    this.temporary_discount = data.temporary_discount || null;
    this.main_image = data.main_image;
    this.additional_images = data.additional_images;
    this.final_price_plus_iva = data.final_price_plus_iva;
    this.status = ProductStandardStatus.ACTIVE;
    this.additional_fees = data.additional_fees;
    this.folder_id = data.folder_id;
    this.inventory_id = data.inventory_id;
    this.account_id = data.account_id;
    this.created_at = new Date();
    this.updated_at = new Date();
  }
}

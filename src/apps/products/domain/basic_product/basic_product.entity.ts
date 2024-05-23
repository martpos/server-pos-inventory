import { PaginateResult } from "mongoose";
import {
  IDAssignment,
  PaginationData,
  Picture,
  StatusMessage,
} from "../products_types";

export interface BasicProduct {
  name: string;
  price: number;
  picture: Picture;
}

export interface BasicProductEntity extends IDAssignment {
  uuid: string;
  mid: string;
  name: string;
  price: number;
  picture: Picture;
}

export interface ManyBasicProducts extends PaginationData {
  docs?: BasicProductEntity[] | null;
}

export interface CreateBasicProduct extends IDAssignment, BasicProduct {}
export interface UpdateBasicProduct extends BasicProduct {
  folder_id: string;
  inventory_id: string;
}

export interface GetManyBasicProductsResponse
  extends PaginateResult<BasicProductEntity | null> {}

export interface GetABasicProductResponse extends StatusMessage {
  product: BasicProductEntity;
}

export interface CudABasicProductResponse extends GetABasicProductResponse {}

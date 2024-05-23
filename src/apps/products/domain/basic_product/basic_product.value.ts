import { Picture } from "../products_types";
import { BasicProductEntity, CreateBasicProduct } from "./basic_product.entity";
import { v1 as uuidv1 } from "uuid";
import { mid } from "mart-id";

export class BasicProductValue implements BasicProductEntity {
  uuid: string;
  name: string;
  price: number;
  picture: Picture;
  inventory_id: string;
  folder_id: string;
  create_by: string;
  mid: string;

  constructor({
    name,
    price,
    picture,
    create_by,
    folder_id,
    inventory_id,
  }: CreateBasicProduct) {
    this.uuid = uuidv1();
    this.mid = mid({ prefix: "PROD", length: "16" });
    this.name = name;
    this.price = price;
    this.picture = picture;
    this.inventory_id = inventory_id;
    this.folder_id = folder_id;
    this.create_by = create_by;
  }
}

import { salesReports, salesReportsEntity } from "../entity/salesReports";
import { v4 as uuid } from "uuid";

export class salesReportsValue implements salesReportsEntity {
  id: string;
  date: Date;
  total_sales: number;
  sold_products: number;
  cash_register_status_ref: string;
  cash_register_id: string;
  auth: { id: string };

  constructor({
    auth,
    cash_register_id,
    cash_register_status_ref,
    sold_products,
    total_sales,
  }: salesReports) {
    this.id = uuid();
    this.date = new Date();
    this.total_sales = total_sales;
    this.sold_products = sold_products;
    this.cash_register_status_ref = cash_register_status_ref;
    this.cash_register_id = cash_register_id;
    this.auth = auth;
  }
}

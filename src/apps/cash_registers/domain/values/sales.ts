import { salesEntity, sales, productSold } from "../entity/sales";
import { v4 as uuid } from "uuid";

export class salesValue implements salesEntity {
  id: string;
  sale_date: Date;
  cash_register_status_ref: string;
  cash_register_id: string;
  money_received: number;
  total_amount: number;
  change: number;
  payment_method: string;
  customer_id: string | null;
  employee_id: string | null;
  products: productSold[];
  total_articles: number;
  sale_status: boolean;
  auth: { id: string };

  constructor({
    cash_register_status_ref,
    auth,
    cash_register_id,
    products,
    sale_status,
    total_articles,
    change,
    customer_id,
    employee_id,
    money_received,
    payment_method,
    sale_date,
    total_amount,
  }: sales) {
    this.id = uuid();
    this.sale_date = sale_date || new Date();
    this.cash_register_status_ref = cash_register_status_ref;
    this.cash_register_id = cash_register_id;
    this.money_received = money_received;
    this.total_amount = total_amount;
    this.change = change;
    this.payment_method = payment_method;
    this.customer_id = customer_id || null;
    this.employee_id = employee_id || null;
    this.products = products || [];
    this.total_articles = total_articles || 0;
    this.sale_status = sale_status || false;
    this.auth = auth;
  }
}

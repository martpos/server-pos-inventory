export interface productSold {
  name: string;
  description: string;
  code: string | number;
  price: number;
  inventory_id: string;
  folder_id: string;
  product_id: string;
}

export interface sales {
  total_amount: number;
  money_received: number;
  change: number;
  payment_method: string;
  customer_id: string | null;
  employee_id: string | null;
  total_articles: number;
  sale_status: boolean;
  sale_date: Date;
  products: productSold[];
  cash_register_id: string;
  cash_register_status_ref: string;
  auth: {
    id: string;
  };
}

export interface salesEntity extends sales {
  id: string;
}

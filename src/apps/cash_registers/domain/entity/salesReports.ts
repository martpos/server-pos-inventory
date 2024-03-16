export interface salesReports {
  total_sales: number;
  sold_products: number;
  cash_register_status_ref: string;
  cash_register_id: string;
  auth: {
    id: string;
  };
}

export interface salesReportsEntity extends salesReports {
  date: Date;
  id: string;
}

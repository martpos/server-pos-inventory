import { salesReports } from "../entity/salesReports";

export interface salesReportsRepository {
  getSalesReports: (auth: { id: string }) => Promise<any>;
  getSalesReportsACashRegisters: (
    cash_register_id: string,
    auth: { id: string }
  ) => Promise<any>;
  getASaleReport: (
    sale_report_id: string,
    auth: { id: string }
  ) => Promise<any>;
  createSaleReport: (data: salesReports) => Promise<any>;
}

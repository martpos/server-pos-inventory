import { salesReports } from "../domain/entity/salesReports";
import { salesReportsRepository } from "../domain/repository/salesReports";
import { salesReportsValue } from "../domain/values/salesReports";

export class SalesReportsUseCase {
  constructor(private readonly salesReports: salesReportsRepository) {}
  public useCreateSaleReport = async (data: salesReports) => {
    const value = new salesReportsValue(data);
    return await this.salesReports.createSaleReport(value);
  };
  public useGetSalesReports = async (auth: { id: string }) => {
    return await this.salesReports.getSalesReports(auth);
  };
  public useGetSalesReportsACashRegisters = async (
    cash_register_id: string,
    auth: {
      id: string;
    }
  ) => {
    return await this.salesReports.getSalesReportsACashRegisters(
      cash_register_id,
      auth
    );
  };
  public useGetASaleReport = async (
    sale_report_id: string,
    auth: {
      id: string;
    }
  ) => {
    return await this.salesReports.getASaleReport(sale_report_id, auth);
  };
}

import { sales } from "../domain/entity/sales";
import { salesRepository } from "../domain/repository/sales";
import { salesValue } from "../domain/values/sales";

export class SalesUseCase {
  constructor(private readonly sales: salesRepository) {}
  public useCreateSale = async (data: sales) => {
    const value = new salesValue(data);
    return await this.sales.createSale(value);
  };
  public useGetASale = async (
    sales_id: string,
    auth: {
      id: string;
    }
  ) => {
    return await this.sales.getASale(sales_id, auth);
  };
  public useGetSales = async (auth: { id: string }) => {
    return await this.sales.getSales(auth);
  };
  public useGetSalesACashRegister = async (
    cash_register_id: string,
    auth: {
      id: string;
    }
  ) => {
    return await this.sales.getSalesACashRegister(cash_register_id, auth);
  };
  public useGetSalesACashRegisterStatus = async (
    cash_register_status_ref: string,
    auth: {
      id: string;
    }
  ) => {
    return await this.sales.getSalesACashRegisterStatus(
      cash_register_status_ref,
      auth
    );
  };
}

import { Document, Schema, model, PaginateModel } from "mongoose";
import { salesReportsEntity } from "../../domain/entity/salesReports";
import mongoosePaginate from "mongoose-paginate-v2";

interface SalesReportsDocument extends Document, salesReportsEntity {
  id: string;
}

const SalesReportsSchema = new Schema<SalesReportsDocument>(
  {
    id: { type: String, required: true },
    total_sales: {
      type: Number,
      required: true,
    },
    sold_products: {
      type: Number,
      required: true,
    },
    cash_register_status_ref: {
      type: String,
      required: true,
    },
    cash_register_id: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now(),
    },
    auth: {
      id: {
        type: String,
        required: true,
      },
    },
  },
  { timestamps: true }
);

SalesReportsSchema.plugin(mongoosePaginate);

const SalesReports = model<
  SalesReportsDocument,
  PaginateModel<SalesReportsDocument>
>("SalesReports", SalesReportsSchema);

export { SalesReports };

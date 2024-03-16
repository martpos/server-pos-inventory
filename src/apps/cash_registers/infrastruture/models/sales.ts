import { Document, Schema, model, PaginateModel } from "mongoose";
import { salesEntity } from "../../domain/entity/sales";
import mongoosePaginate from "mongoose-paginate-v2";

interface SalesDocument extends Document, salesEntity {
  id: string;
}

const SalesSchema = new Schema<SalesDocument>(
  {
    id: { type: String, required: true },
    total_amount: {
      type: Number,
      required: true,
    },
    money_received: {
      type: Number,
      default: 0,
    },
    change: {
      type: Number,
      default: 0,
    },
    payment_method: {
      type: String,
      required: true,
    },
    customer_id: {
      type: String,
      default: null,
    },
    employee_id: {
      type: String,
      default: null,
    },
    total_articles: {
      type: Number,
      required: true,
    },
    sale_status: {
      type: Boolean,
      required: true,
    },
    sale_date: {
      type: Date,
      default: Date.now(),
    },
    products: [
      {
        name: {
          type: String,
          required: true,
        },
        description: {
          type: String,
        },
        code: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        inventory_id: {
          type: String,
          required: true,
        },
        folder_id: {
          type: String,
          required: true,
        },
        product_id: {
          type: String,
          required: true,
        },
      },
    ],
    cash_register_id: {
      type: String,
      required: true,
    },
    cash_register_status_ref: {
      type: String,
      required: true,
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

SalesSchema.plugin(mongoosePaginate);

const Sales = model<SalesDocument, PaginateModel<SalesDocument>>(
  "Sales",
  SalesSchema
);

export { Sales };

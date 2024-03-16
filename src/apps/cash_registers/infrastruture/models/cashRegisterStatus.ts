import { Document, Schema, model, PaginateModel } from "mongoose";
import { cashRegisterStatusEntity } from "../../domain/entity/cashRegisterStatus";
import mongoosePaginate from "mongoose-paginate-v2";

interface CashRegisterStatusDocument
  extends Document,
    cashRegisterStatusEntity {
  id: string;
}

const CashRegisterStatusSchema = new Schema<CashRegisterStatusDocument>(
  {
    id: { type: String, required: true },
    ref: { type: String, required: true },
    status: {
      type: Boolean,
      default: true,
    },
    details: {
      open: {
        status: {
          type: Boolean,
          default: true,
        },
        date: {
          type: Date,
          default: Date.now(),
        },
      },
      close: {
        status: {
          type: Boolean,
          default: false,
        },
        date: {
          type: Date,
          default: null,
        },
      },
    },
    auth: {
      id: {
        type: String,
        required: true,
      },
    },
    cash_register_id: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

CashRegisterStatusSchema.plugin(mongoosePaginate);

const CashRegisterStatus = model<
  CashRegisterStatusDocument,
  PaginateModel<CashRegisterStatusDocument>
>("CashRegisterStatus", CashRegisterStatusSchema);

export { CashRegisterStatus };

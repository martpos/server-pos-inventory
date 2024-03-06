import { Document, Schema, model, PaginateModel } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

interface AssignInventories {
  inventory_id: string;
  name: string;
}

interface CashRegistersEntity {
  id: string;
  name: string;
  code: number;
  auth: {
    id: string;
  };
  authorized_persons: string[];
  assigned_inventories: AssignInventories[];
}

interface CashRegistersDocument extends Document, CashRegistersEntity {
  id: string;
}

const CashRegistersSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    code: { type: Number },
    auth: {
      id: { type: String, required: true },
    },
    authorized_persons: {
      type: Array<{ type: String }>,
    },
    assigned_inventories: {
      type: Array<{
        name: {
          type: String;
        };
        inventory_id: {
          type: String;
        };
      }>,
    },
  },
  { timestamps: true }
);

CashRegistersSchema.plugin(mongoosePaginate);

const CashRegisters = model<
  CashRegistersDocument,
  PaginateModel<CashRegistersDocument>
>("CashRegisters", CashRegistersSchema);

export { CashRegisters };

import { PaginateModel, Schema, model } from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import { BasicProductEntity } from '../../domain';

interface BasicProductDocument extends Document, BasicProductEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret.id;
  return ret;
};

const BasicProductSchema = new Schema<BasicProductDocument>(
  {
    uuid: { type: String, required: true, unique: true },
    mid: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    picture: {
      url: { type: String, default: null },
      public_id: { type: String, default: null },
    },
    create_by: { type: String, required: true },
    inventory_id: { type: String, required: true },
    folder_id: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
  },
);

BasicProductSchema.plugin(mongoosePaginate);

const BasicProductModel = model<BasicProductDocument, PaginateModel<BasicProductEntity>>(
  'BasicProduct',
  BasicProductSchema,
);

export { BasicProductModel };

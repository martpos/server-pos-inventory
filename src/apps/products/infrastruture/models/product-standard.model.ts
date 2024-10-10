import { PaginateModel, Schema, model } from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import { ProductStandardEntity, ProductStandardStatus } from '../../domain';

interface Entity extends Document, ProductStandardEntity {}

const transform = (_doc: any, ret: any) => {
  delete ret._id;
  delete ret.id;
  return ret;
};

const imageSchema = new Schema(
  {
    url: { type: String, required: true },
    id: { type: String, required: true },
  },
  {
    timestamps: false,
    versionKey: false,
    _id: false,
    id: false,
  },
);

const discountSchema = new Schema(
  {
    discount_amount: { type: Number, required: true },
    expiration_date: { type: Date, required: true },
  },
  {
    timestamps: false,
    versionKey: false,
    _id: false,
    id: false,
  },
);

const schema = new Schema<Entity>(
  {
    mmid: { type: String, required: true },
    ref: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, default: null },
    initial_price: { type: Number, required: true },
    iva: { type: Number, required: true },
    final_price: { type: Number, required: true },
    final_price_plus_iva: { type: Number, required: true },
    available_quantity: { type: Number, required: true },
    low_stock_threshold: { type: Number, required: true },
    barcode: { type: String, required: true },
    description: { type: String, default: null },
    temporary_discount: { type: discountSchema, default: null },
    main_image: { type: imageSchema, default: null },
    additional_images: { type: [imageSchema], default: null },
    status: {
      type: String,
      enum: Object.values(ProductStandardStatus),
      required: true,
    },
    additional_fees: { type: Number, default: 0 },
    folder_id: { type: String, required: true },
    inventory_id: { type: String, required: true },
    account_id: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
  },
);

schema.plugin(mongoosePaginate);

const productStandardModel = model<Entity, PaginateModel<ProductStandardEntity>>(
  'ProductStandard',
  schema,
);

export { productStandardModel };

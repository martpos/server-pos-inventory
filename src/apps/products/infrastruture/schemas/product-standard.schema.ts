import { z } from 'zod';

const ProductStandardTemporaryDiscountSchema = z.object({
  discount_amount: z
    .number()
    .nonnegative({ message: 'The discount amount must be a positive number.' }),
  expiration_date: z
    .string()
    .refine((date) => new Date(date) > new Date(), {
      message: 'The expiration date must be in the future.',
    })
    .refine((date) => !isNaN(new Date(date).getTime()), {
      message: 'The expiration date must be valid.',
    }),
});

export const ProductStandardSchema = z
  .object({
    name: z.string().min(1, { message: 'The product name is required.' }),
    initial_price: z.number().positive({ message: 'The initial price must be greater than zero.' }),
    final_price: z.number().positive({ message: 'The final price must be greater than zero.' }),
    iva: z.number().nonnegative({ message: 'The VAT must be a positive number.' }),
    available_quantity: z
      .number()
      .nonnegative({ message: 'The available quantity must be a positive number.' }),
    low_stock_threshold: z
      .number()
      .nonnegative({ message: 'The low stock threshold must be a positive number.' }),
    barcode: z.string().min(1, { message: 'The barcode is required.' }),
    additional_fees: z
      .number()
      .nonnegative({ message: 'Additional fees must be a positive number.' }),
    folder_id: z.string().min(1, { message: 'The folder ID is required.' }),
    inventory_id: z.string().min(1, { message: 'The inventory ID is required.' }),
    account_id: z.string().min(1, { message: 'The account ID is required.' }),
    description: z.string().nullable().optional(),
    temporary_discount: ProductStandardTemporaryDiscountSchema.nullable().optional(),
    category: z.string().nullable().optional(),
  })
  .refine((data) => data.final_price >= data.initial_price, {
    message: 'The final price must not be less than the initial price.',
    path: ['final_price'],
  });

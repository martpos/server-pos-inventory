import { z } from "zod";

export const CreateBasicProductSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(80, "The maximum number of characters for the name is 80"),
  price: z
    .number()
    .min(1, "Price is required")
    .nonnegative("The price cannot be negative"),
  folder_id: z.string().min(1, "Folder id is required"),
  inventory_id: z.string().min(1, "Inventory id is required"),
});

export const UpdateBasicProductSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(80, "The maximum number of characters for the name is 80"),
  price: z
    .number()
    .min(1, "Price is required")
    .nonnegative("The price cannot be negative"),
  folder_id: z.string().min(1, "Folder id is required"),
  inventory_id: z.string().min(1, "Inventory id is required"),
  picture_id: z.string().min(1, "Picture id is required"),
  picture_url: z.string().min(1, "Picture id is required"),
  product_id: z.string().min(1, "Product id is required"),
});

import { Product } from "../../domain/entity";
import { ProductRepository } from "../../domain/repository";
import { ProductModel } from "../models/product.schema";

const Unauthorized = {
  message: "Unauthorized access",
};

export class MongoRepository implements ProductRepository {
  async getProducts(
    create_by: string,
    paginate: { page: number }
  ): Promise<any> {
    return await ProductModel.paginate({ create_by }, { page: paginate.page });
  }
  async getProductsFromInventories(
    data: { inventory_id: string }[]
  ): Promise<any> {
    const inventoryIds = data.map((item) => item.inventory_id);
    const res = await ProductModel.paginate(
      {
        inventory_id: { $in: inventoryIds },
      },
      { limit: 100 }
    );
    return res;
  }
  async getInventoryProducts(
    create_by: string,
    inventory_id: string,
    paginate: { page: number }
  ): Promise<any> {
    const products = await ProductModel.paginate(
      { inventory_id },
      { page: paginate.page }
    );
    if (products.docs.length === 0) {
      return products;
    }
    if (products.docs[0]?.create_by !== create_by) return Unauthorized;
    return products;
  }
  async getFolderProducts(
    folder_uuid: string,
    create_by: string,
    paginate: { page: number }
  ): Promise<any> {
    const products = await ProductModel.paginate(
      { folder_id: folder_uuid },
      { page: paginate.page }
    );
    if (products.docs.length === 0) {
      return products;
    }
    if (products.docs[0]?.create_by !== create_by) return Unauthorized;
    return products;
  }
  async getAProduct(product_uuid: string, create_by: string): Promise<any> {
    const products = await ProductModel.findOne({
      uuid: product_uuid,
      create_by,
    });
    if (products?.create_by !== create_by) return Unauthorized;
    return products;
  }
  async searchProducts(query: string, create_by: string): Promise<any> {
    const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
    const results = await ProductModel.find({
      create_by,
      $or: [
        { uuid: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { code: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
        { taxes: { $regex: query, $options: "i" } },
        { quantity },
      ],
    });
    return results;
  }
  async searchFolderProducts(
    query: string,
    create_by: string,
    folder_id: string
  ): Promise<any> {
    const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
    const results = await ProductModel.find({
      create_by,
      folder_id,
      $or: [
        { uuid: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { code: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
        { taxes: { $regex: query, $options: "i" } },
        { quantity },
      ],
    });
    return results;
  }
  async searchInventoryProducts(
    query: string,
    create_by: string,
    inventory_id: string
  ): Promise<any> {
    const quantity = isNaN(parseInt(query)) ? null : parseInt(query);
    const results = await ProductModel.find({
      create_by,
      inventory_id,
      $or: [
        { uuid: { $regex: query, $options: "i" } },
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { code: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
        { taxes: { $regex: query, $options: "i" } },
        { quantity },
      ],
    });
    return results;
  }
  async createProduct(productData: Product): Promise<any> {
    return await ProductModel.create(productData);
  }
  async updateProduct(productData: Product, product_id: string): Promise<any> {
    return await ProductModel.findOneAndUpdate(
      { uuid: product_id },
      productData
    );
  }
  async deleteProduct(product_uuid: string): Promise<any> {
    return await ProductModel.findOneAndDelete({ uuid: product_uuid });
  }
  async deleteFolderProduct(
    folder_uuid: string,
    create_by: string
  ): Promise<any> {
    const product = await ProductModel.findOne({ folder_id: folder_uuid });
    const res = await ProductModel.deleteMany({ folder_id: folder_uuid });
    if (product === null) return res;
    if (product?.create_by !== create_by) return Unauthorized;
    return res;
  }
  async deleteInventoryProduct(
    inventory_id: string,
    create_by: string
  ): Promise<any> {
    const product = await ProductModel.findOne({ inventory_id });
    const res = await ProductModel.deleteMany({ inventory_id });
    if (product === null) return res;
    if (product?.create_by !== create_by) return Unauthorized;
    return res;
  }
}

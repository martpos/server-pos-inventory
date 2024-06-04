import { deleteImage } from "../../../../libs";
import {
  BasicProductEntity,
  BasicProductRepository,
  CreateBasicProduct,
  GetManyBasicProductsResponse,
  UpdateBasicProduct,
} from "../../domain";
import { BasicProductModel } from "../models";

export class BasicProductsMongoRepository implements BasicProductRepository {
  async createBasicProduct(
    product: CreateBasicProduct
  ): Promise<BasicProductEntity | null> {
    const productCreated = await BasicProductModel.create(product);
    return productCreated;
  }
  async updateBasicProduct(
    product_id: string,
    create_by: string,
    product: UpdateBasicProduct
  ): Promise<BasicProductEntity | null> {
    const productUpdated = await BasicProductModel.findOneAndUpdate(
      { uuid: product_id, create_by },
      product,
      { new: true }
    );
    return productUpdated;
  }
  async deleteBasicProduct(
    product_id: string,
    create_by: string
  ): Promise<BasicProductEntity | null> {
    try {
      const productDeleted = await BasicProductModel.findOneAndDelete(
        { uuid: product_id, create_by },
        { new: true }
      );

      await deleteImage(productDeleted?.picture?.public_id!);

      return productDeleted;
    } catch (error) {
      return null;
    }
  }

  async deleteManyBasicProductsFromAnFolder(
    folder_id: string,
    create_by: string
  ): Promise<any | null> {
    try {
      const products: any = await BasicProductModel.find({
        folder_id,
        create_by,
      });

      if (products) {
        await Promise.all(
          products.map(async (product: any) => {
            try {
              await deleteImage(product?.picture?.public_id!);
            } catch (error) {
              console.error(
                `Error deleting image for product ${product._id}:`,
                error
              );
            }
          })
        );

        const res: any = await BasicProductModel.deleteMany({
          folder_id,
          create_by,
        });
        return res;
      }

      return products;
    } catch (error) {
      console.error("Error in deleting products or images:", error);
      return error;
    }
  }

  async deleteManyBasicProductsFromAnInventory(
    inventory_id: string,
    create_by: string
  ): Promise<any | null> {
    try {
      const products: any = await BasicProductModel.find({
        inventory_id,
        create_by,
      });

      if (products) {
        await Promise.all(
          products.map(async (product: any) => {
            try {
              if (product?.picture?.public_id !== null) {
                await deleteImage(product?.picture?.public_id);
              }
            } catch (error) {
              console.error(
                `Error deleting image for product ${product.uuid}:`,
                error
              );
            }
          })
        );

        const res: any = await BasicProductModel.deleteMany({
          inventory_id,
          create_by,
        });

        return res;
      }

      return products;
    } catch (error) {
      console.error("Error in deleting products or images:", error);
      return error;
    }
  }

  getABasicProduct(
    _product_id: string,
    _create_by: string
  ): Promise<BasicProductEntity | null> {
    throw new Error("Method not implemented.");
  }

  async getManyBasicProductsFromAnInventory(
    inventory_id: string,
    create_by: string
  ): Promise<GetManyBasicProductsResponse | null> {
    const products = await BasicProductModel.paginate(
      { inventory_id },
      { limit: 20, page: 1, sort: { updatedAt: -1 } }
    );
    if (products.totalDocs !== 0 && products.docs[0].create_by !== create_by)
      return null;
    return products;
  }

  async getManyBasicProductsFromAnFolder(
    folder_id: string,
    create_by: string
  ): Promise<GetManyBasicProductsResponse | null> {
    const products = await BasicProductModel.paginate(
      { folder_id },
      { limit: 20, page: 1, sort: { updatedAt: -1 } }
    );
    if (products.totalDocs !== 0 && products.docs[0].create_by !== create_by)
      return null;
    return products;
  }
}

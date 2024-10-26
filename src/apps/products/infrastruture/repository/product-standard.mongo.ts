import mongoose, { FilterQuery, PaginateOptions } from 'mongoose';
import { pickKeys } from '../../../../helpers';
import { deleteImage, uploadImageCloud } from '../../../../libs';
import {
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseData,
  ResponseDataDocument,
  ResponseDataPagination,
} from '../../../../models';
import { addPercentage, responseFormatter } from '../../../../utilities';
import {
  CreateProductStandardType,
  DecreaseQuantityProduct,
  DeleteManyProductsResponse,
  DocumentDecreaseQuantityProductResponse,
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
  EditProductStandard,
  ProductStandardEntity,
  ProductStandardRepository,
} from '../../domain';
import { PaginateAndSearchFactory } from '../factories';
import { productStandardModel as model } from '../models';

export class ProductoStandardMongoRepository implements ProductStandardRepository {
  private paginateAndSearchFactory = new PaginateAndSearchFactory();

  constructor() {
    this.paginateAndSearchFactory = new PaginateAndSearchFactory();
  }

  async decreaseQuantityProductStandards(
    account_id: string,
    decrease_products: DecreaseQuantityProduct[],
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentDecreaseQuantityProductResponse>> {
    if (!decrease_products.length) {
      return {
        code: 400,
        is_error: true,
        message: 'No products provided to decrease quantity',
        data: undefined,
      };
    }

    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataDocument<DocumentDecreaseQuantityProductResponse>) =>
      responseFormatter(response_type, res);

    try {
      const bulkOperations = await Promise.all(
        decrease_products.map(async (product) => {
          const currentProduct = await model
            .findOne({ account_id, mmid: product.mmid })
            .select(['mmid', 'available_quantity', '-_id']);
          const newQuantity = Math.max(
            (currentProduct?.available_quantity || 0) - product.decrease_quantity,
            0,
          );

          return {
            updateOne: {
              filter: { account_id, mmid: product.mmid },
              update: { $set: { available_quantity: newQuantity } },
            },
          };
        }),
      );

      const productsDecreased = await model.bulkWrite(bulkOperations);

      const allProperties = {
        acknowledged: productsDecreased.ok === 1,
        matched_count: productsDecreased.matchedCount,
        modified_count: productsDecreased.modifiedCount,
        upserted_count: productsDecreased.upsertedCount,
      };

      const dataProductsDecreaseResponse = options?.select
        ? pickKeys(allProperties, options?.select as any)
        : allProperties;

      return rf({
        code: 200,
        is_error: false,
        message: 'Product quantities decreased successfully',
        data: {
          document: dataProductsDecreaseResponse,
        },
      });
    } catch (error) {
      console.error('Error decreasing product quantities:', error);
      return rf({
        code: 500,
        is_error: true,
        message: 'Error decreasing product quantities',
        data: undefined,
      });
    }
  }
  async getProductsFromMultipleInventories(
    account_id: string,
    inventories_id: string[] | undefined,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> {
    if (!inventories_id || inventories_id.length === 0) {
      return {
        code: 404,
        is_error: false,
        message: 'Products not found',
        data: undefined,
      };
    }

    const paginateAndSearch = this.paginateAndSearchFactory.create<
      ProductStandardEntity,
      DocumentPaginationProductStandardResponse
    >(model);

    return paginateAndSearch.paginateAndSearch({
      options: options,
      filters: {
        account_id,
        inventory_id: { $in: inventories_id },
      },
      searchFields: [
        { field: 'barcode', value: options.search },
        { field: 'name', value: options.search },
      ],
      messages: {
        notFound: 'Products not found',
        found: 'Products successfully found',
        error: 'Error getting products',
      },
    });
  }
  async deleteProductStandardsByEntity(
    account_id: string,
    entity: 'folder' | 'inventory',
    entity_id: string,
    session?: mongoose.ClientSession,
  ): Promise<ResponseDataDocument<DeleteManyProductsResponse>> {
    const batchSize = 50;
    let totalDeleted = 0;
    let acknowledged = true;

    const deleteImageWithRetry = async (imageId: string, retries = 3): Promise<void> => {
      for (let attempt = 1; attempt <= retries; attempt++) {
        try {
          await deleteImage(imageId);
          console.log(`Image ${imageId} deleted successfully`);
          return;
        } catch (error) {
          console.error(`Attempt ${attempt} to delete image ${imageId} failed:`, error);
          if (attempt === retries) {
            throw new Error(`Failed to delete image ${imageId} after ${retries} attempts`);
          }
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
      }
    };

    try {
      while (true) {
        const products = await model
          .find({
            account_id,
            [`${entity}_id`]: entity_id,
          })
          .select(['main_image', 'mmid'])
          .limit(batchSize)
          .session(session || null);

        if (products.length === 0) {
          break;
        }

        await Promise.all(
          products.map(async (p) => {
            if (p.main_image !== null) {
              await deleteImageWithRetry(p.main_image.id);
            }
          }),
        );

        const productsDelete = await model
          .deleteMany({
            account_id,
            [`${entity}_id`]: entity_id,
            mmid: { $in: products.map((p) => p.mmid) },
          })
          .session(session || null);

        totalDeleted += productsDelete.deletedCount;
        acknowledged = acknowledged && productsDelete.acknowledged;
      }

      if (totalDeleted === 0) {
        return {
          code: 200,
          data: {
            document: {
              deleted_count: 0,
              acknowledged: acknowledged,
            },
          },
          message: 'No products were deleted',
        };
      }

      return {
        code: 200,
        message: `${totalDeleted} products have been successfully removed`,
        data: {
          document: {
            deleted_count: totalDeleted,
            acknowledged: acknowledged,
          },
        },
      };
    } catch (error) {
      console.error('Error deleting products:', error);
      return {
        code: 500,
        message: 'Error deleting products',
        is_error: true,
        data: undefined,
      };
    }
  }
  async getProductStandardByID(
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> {
    const response_type = options.response_type || 'default';
    const select = [...(options?.select ?? []), '-_id', '-account_id', '-ref'];
    const rf = (res: ResponseData) => responseFormatter(response_type, res);

    try {
      const product = await model.findOne({ account_id, mmid: product_id }).select(select);

      if (!product) {
        return rf({
          code: 404,
          message: 'Product not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: 'Product successfully found',
        is_error: false,
        data: {
          document: product,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: 'Error getting product',
        is_error: true,
        data: undefined,
      });
    }
  }
  async getProductsStandardByFolderID(
    account_id: string,
    folder_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> {
    const paginateAndSearch = this.paginateAndSearchFactory.create<
      ProductStandardEntity,
      DocumentPaginationProductStandardResponse
    >(model);

    return paginateAndSearch.paginateAndSearch({
      options,
      filters: { folder_id, account_id },
      searchFields: [
        { field: 'description', value: options.search },
        { field: 'category', value: options.search },
        { field: 'status', value: options.search },
        { field: 'name', value: options.search },
        { field: 'barcode', value: options.search },
      ],
      messages: {
        notFound: 'Products not found',
        found: 'Products successfully found',
        error: 'Error getting products',
      },
    });
  }
  async getProductsStandardByInventoryID(
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> {
    const paginateAndSearch = this.paginateAndSearchFactory.create<
      ProductStandardEntity,
      DocumentPaginationProductStandardResponse
    >(model);

    return paginateAndSearch.paginateAndSearch({
      options,
      filters: { inventory_id, account_id },
      searchFields: [
        { field: 'description', value: options.search },
        { field: 'category', value: options.search },
        { field: 'status', value: options.search },
        { field: 'name', value: options.search },
        { field: 'barcode', value: options.search },
      ],
      messages: {
        notFound: 'Products not found',
        found: 'Products successfully found',
        error: 'Error getting products',
      },
    });
  }
  async createProductStandard(
    product: CreateProductStandardType,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseData) => responseFormatter(response_type, res);

    try {
      const newProduct = await model.create({
        ...product,
        final_price: product.final_price,
        final_price_plus_iva: addPercentage(product.final_price, product.iva),
      });

      if (!newProduct) {
        return rf({
          code: 400,
          message: 'Error creating product standard',
          is_error: true,
          data: undefined,
        });
      }

      const AllPropertiesProduct = {
        mmid: newProduct.mmid,
        name: newProduct.name,
        description: newProduct.description,
        category: newProduct.category,
        barcode: newProduct.barcode,
        main_image: newProduct.main_image,
        additional_images: newProduct.additional_images,
        available_quantity: newProduct.available_quantity,
        initial_price: newProduct.initial_price,
        final_price: newProduct.final_price,
        iva: newProduct.iva,
        additional_fees: newProduct.additional_fees,
        low_stock_threshold: newProduct.low_stock_threshold,
        status: newProduct.status,
        temporary_discount: newProduct.temporary_discount,
        folder_id: newProduct.folder_id,
        inventory_id: newProduct.inventory_id,
        created_at: newProduct.created_at,
        updated_at: newProduct.updated_at,
      };

      const productCreated = options?.select
        ? pickKeys(AllPropertiesProduct, options.select as any)
        : AllPropertiesProduct;

      return rf({
        code: 201,
        message: 'Product Standard created successfully',
        is_error: false,
        data: {
          document: productCreated,
        },
      });
    } catch (error) {
      console.log(error);
      return rf({
        code: 500,
        is_error: true,
        message: 'Internal Server Error occurred while creating product',
        data: undefined,
      });
    }
  }
  async updateProductStandard(
    account_id: string,
    product_id: string,
    product: EditProductStandard,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> {
    const select = [...(options?.select ?? []), '-_id', '-account_id', '-ref'];
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseData) => responseFormatter(response_type, res);

    try {
      const productFound = await model.findOne({ account_id, mmid: product_id });

      if (!productFound) {
        return rf({
          code: 404,
          is_error: true,
          message: 'Product Standard not found',
          data: undefined,
        });
      }

      if (productFound.additional_images && productFound.additional_images.length >= 5) {
        return rf({
          code: 404,
          is_error: true,
          message: 'The limit of additional images is exceeded',
          data: undefined,
        });
      }

      let main_image = productFound.main_image;

      if (
        product.main_image &&
        product.main_image.main_image_file &&
        product.main_image.type_action_image === 'upload'
      ) {
        const imageUploaded = await uploadImageCloud(product.main_image.main_image_file);
        main_image = {
          id: imageUploaded.public_id,
          url: imageUploaded.secure_url,
        };
        if (product.main_image.main_image_id) {
          await deleteImage(product.main_image.main_image_id);
        }
      }

      if (product.main_image && product.main_image.type_action_image === 'remove') {
        if (product.main_image.main_image_id) {
          await deleteImage(product.main_image.main_image_id);
          main_image = null;
        }
      }

      const productUpdated = await model
        .findOneAndUpdate(
          { account_id, mmid: product_id },
          {
            name: product.name,
            description: product.description,
            initial_price: product.initial_price,
            final_price: product.final_price,
            final_price_plus_iva: addPercentage(product.final_price, product.iva),
            iva: product.iva,
            available_quantity: product.available_quantity,
            low_stock_threshold: product.low_stock_threshold,
            barcode: product.barcode,
            temporary_discount: product.temporary_discount,
            additional_fees: product.additional_fees,
            category: product.category,
            main_image,
          },
          { new: true },
        )
        .select(select);

      if (!productUpdated) {
        return rf({
          code: 404,
          is_error: true,
          message: 'Product Standard not found',
          data: undefined,
        });
      }

      return rf({
        code: 200,
        is_error: false,
        message: 'Product Standard updated successfully',
        data: {
          document: productUpdated,
        },
      });
    } catch (error) {
      console.log(error);
      return rf({
        code: 500,
        is_error: true,
        message: 'Internal Server Error occurred while updating product',
        data: undefined,
      });
    }
  }
  async deleteProductStandard(
    account_id: string,
    product_id: string,
    options: OptionsDocumentResponse,
  ): Promise<ResponseDataDocument<DocumentProductStandardResponse>> {
    const select = [...(options?.select ?? []), '-_id', '-account_id', '-ref'];
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseData) => responseFormatter(response_type, res);

    try {
      const productDelete = await model
        .findOneAndDelete({ account_id, mmid: product_id })
        .select(select);

      if (!productDelete) {
        return rf({
          code: 404,
          is_error: true,
          message: 'Product Standard not found',
          data: undefined,
        });
      }

      if (productDelete.main_image?.id) {
        await deleteImage(productDelete.main_image.id);
      }

      return rf({
        code: 200,
        is_error: false,
        message: 'Product Standard deleted successfully',
        data: {
          document: productDelete,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        is_error: true,
        message: 'Internal Server Error occurred while deleting product',
        data: undefined,
      });
    }
  }
}

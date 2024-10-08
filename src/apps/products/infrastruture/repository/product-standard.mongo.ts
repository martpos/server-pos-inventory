import { FilterQuery, PaginateOptions } from 'mongoose';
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
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
  EditProductStandard,
  ProductStandardEntity,
  ProductStandardRepository,
} from '../../domain';
import { productStandardModel as model } from '../models';
import { pickKeys } from '../../../../helpers';
import { deleteImage, uploadImageCloud } from '../../../../libs';

export class ProductoStandardMongoRepository implements ProductStandardRepository {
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
          is_error: true,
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
    const response_type = options.response_type || 'default';
    const isSearch = Boolean(options.search);
    const rf = (res: ResponseDataPagination<DocumentPaginationProductStandardResponse>) =>
      responseFormatter(response_type, res);

    const search: FilterQuery<ProductStandardEntity>[] = [
      { description: { $regex: options.search, $options: 'i' } },
      { category: { $regex: options.search, $options: 'i' } },
      { barcode: { $regex: options.search, $options: 'i' } },
      { status: { $regex: options.search, $options: 'i' } },
      { name: { $regex: options.search, $options: 'i' } },
      { mmid: { $regex: options.search, $options: 'i' } },
    ];

    const queryOptions: FilterQuery<ProductStandardEntity> | undefined = {
      folder_id,
      account_id,
      ...(isSearch && { $or: search }),
    };

    const paginateOptions: PaginateOptions = {
      page: options?.page ?? 1,
      limit: options?.limit ?? 10,
      sort: options?.sort ? { [options.sort]: -1 } : { created_at: -1 },
      select: Array.isArray(options?.select) ? [...options.select, '-_id'] : ['-_id'],
    };

    try {
      const products = await model.paginate(queryOptions, paginateOptions);

      if (!products) {
        return rf({
          code: 404,
          is_error: true,
          message: 'Products Standard not founds',
          data: undefined,
        });
      }

      return rf({
        code: 200,
        is_error: false,
        message: 'Products Standard successfully found',
        data: {
          pagination: {
            current_page: products.page,
            total_page: products.totalPages,
            total_items: products.totalDocs,
            limit: products.limit,
            docs: products.docs,
            canNextPage: products.hasNextPage,
            canPrevPage: products.hasPrevPage,
          },
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        is_error: true,
        message: 'Error getting products standard',
        data: undefined,
      });
    }
  }
  async getProductsStandardByInventoryID(
    account_id: string,
    inventory_id: string,
    options: OptionsPaginationResponse,
  ): Promise<ResponseDataPagination<DocumentPaginationProductStandardResponse>> {
    const response_type = options.response_type || 'default';
    const isSearch = Boolean(options.search);
    const rf = (res: ResponseDataPagination<DocumentPaginationProductStandardResponse>) =>
      responseFormatter(response_type, res);

    const search: FilterQuery<ProductStandardEntity>[] = [
      { description: { $regex: options.search, $options: 'i' } },
      { category: { $regex: options.search, $options: 'i' } },
      { barcode: { $regex: options.search, $options: 'i' } },
      { status: { $regex: options.search, $options: 'i' } },
      { name: { $regex: options.search, $options: 'i' } },
      { mmid: { $regex: options.search, $options: 'i' } },
    ];

    const queryOptions: FilterQuery<ProductStandardEntity> | undefined = {
      inventory_id,
      account_id,
      ...(isSearch && { $or: search }),
    };

    const paginateOptions: PaginateOptions = {
      page: options?.page ?? 1,
      limit: options?.limit ?? 10,
      sort: options?.sort ? { [options.sort]: -1 } : { created_at: -1 },
      select: Array.isArray(options?.select) ? [...options.select, '-_id'] : ['-_id'],
    };

    try {
      const products = await model.paginate(queryOptions, paginateOptions);

      if (!products) {
        return rf({
          code: 404,
          is_error: true,
          message: 'Products Standard not founds',
          data: undefined,
        });
      }

      return rf({
        code: 200,
        is_error: false,
        message: 'Products Standard successfully found',
        data: {
          pagination: {
            current_page: products.page,
            total_page: products.totalPages,
            total_items: products.totalDocs,
            limit: products.limit,
            docs: products.docs,
            canNextPage: products.hasNextPage,
            canPrevPage: products.hasPrevPage,
          },
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        is_error: true,
        message: 'Error getting products standard',
        data: undefined,
      });
    }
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

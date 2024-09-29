import { Request, Response } from 'express';
import { deleteImage, uploadImageCloud, uploadImagesCloud } from '../../../../libs';
import { getFileImages } from '../../../../helpers';
import { ProductStandardUseCases } from '../../app';
import { ProductStandardImage } from '../../domain';
import { productStandardModel as model } from '../models';

export class ProductStandardControllers {
  constructor(private use: ProductStandardUseCases) {}

  public getProductStandardByID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const lang = req.lang;
      const query = req.query;
      const { product_id } = req.params;

      const data = await this.use.getProductStandardByID(auth.id, product_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({ message: 'Error getting product standard', error });
    }
  };

  public getProductsStandardByFolderID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const query = req.query;
      const lang = req.lang;
      const translations = req.translations;
      const { folder_id } = req.params;

      const data = await this.use.getProductsStandardByFolderID(auth.id, folder_id, {
        translations,
        language: lang,
        limit: Number(query.limit) || 10,
        page: Number(query.page) || 1,
        sort: query.sort ? String(query.sort) : undefined,
        search: query.search ? String(query.search) : undefined,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Error al obtener productos estándar por carpeta', error });
    }
  };

  public getProductsStandardByInventoryID = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const query = req.query;
      const lang = req.lang;
      const translations = req.translations;
      const { inventory_id } = req.params;

      const data = await this.use.getProductsStandardByInventoryID(auth.id, inventory_id, {
        translations,
        language: lang,
        limit: Number(query.limit) || 10,
        page: Number(query.page) || 1,
        sort: query.sort ? String(query.sort) : undefined,
        search: query.search ? String(query.search) : undefined,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Error al obtener productos estándar por inventario', error });
    }
  };

  public createProductStandard = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const product = req.body;
    const lang = req.lang;
    const query = req.query;
    const { files } = req;

    let main_image: ProductStandardImage | null = null;
    let additional_images: ProductStandardImage[] = [];

    if (files && files.additional_images) {
      const images = getFileImages(files.additional_images);
      if (images.length > 5) {
        return res.status(406).json({
          code: 206,
          message: 'The limit of additional images is 5',
          is_error: true,
          data: undefined,
        });
      }
    }

    try {
      if (files && files.main_image) {
        const imageUploaded = await uploadImageCloud(files.main_image);
        main_image = {
          id: imageUploaded.public_id,
          url: imageUploaded.url,
        };
      }

      if (files && files.additional_images) {
        const imagesUploaded = await uploadImagesCloud(files.additional_images);
        imagesUploaded.forEach((i) => {
          additional_images.push({
            id: i.public_id,
            url: i.url,
          });
        });
      }

      const data = await this.use.createProductStandard(
        {
          ...product,
          main_image,
          additional_images: additional_images.length > 0 ? additional_images : null,
          account_id: auth.id,
          final_price: Number(product.final_price),
          iva: Number(product.iva),
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type ? (String(query.response_type) as any) : undefined,
        },
      );

      if (data.code !== 201) {
        if (main_image) {
          await deleteImage(main_image.id);
        }

        if (additional_images.length > 0) {
          for (const image of additional_images) {
            await deleteImage(image.id);
          }
        }
      }

      return res.status(data.code || 201).json(data);
    } catch (error) {
      if (main_image) {
        await deleteImage(main_image.id);
      }

      if (additional_images.length > 0) {
        for (const image of additional_images) {
          await deleteImage(image.id);
        }
      }

      return res.status(500).json({
        code: 500,
        message: 'Error al crear el producto estándar',
        is_error: true,
        data: undefined,
        error,
      });
    }
  };

  public updateProductStandard = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const { product_id } = req.params;
    const product = req.body;
    const lang = req.lang;
    const query = req.query;
    const files = req.files;

    let main_image: ProductStandardImage | null = product.main_image
      ? JSON.parse(product.main_image)
      : null;
    let additional_images: ProductStandardImage[] = product.additional_images
      ? JSON.parse(product.additional_images)
      : [];

    const images_id_change: string[] | undefined = product.images_id_change
      ? product.images_id_change.split(',')
      : undefined;
    const image_id: string | undefined = product.image_id;

    if (files && files.additional_images_files) {
      const images = getFileImages(files.additional_images_files);
      if (images.length > 5) {
        return res.status(406).json({
          code: 206,
          message: 'The limit of additional images is 5',
          is_error: true,
          data: undefined,
        });
      }
    }

    try {
      const productFound = await model.findOne({ account_id: auth.id, mmid: product_id });

      if (!productFound) {
        return res.status(404).json({
          code: 404,
          is_error: true,
          message: 'Product Standard not found',
          data: undefined,
        });
      }

      if (productFound.additional_images && productFound.additional_images.length >= 5) {
        return res.status(406).json({
          code: 406,
          is_error: true,
          message: 'The limit of additional images is exceeded',
          data: undefined,
        });
      }

      if (image_id) {
        await deleteImage(image_id);
      }
      if (image_id && files && files.main_image_file) {
        const imageUploaded = await uploadImageCloud(files.main_image_file);
        main_image = {
          id: imageUploaded.public_id,
          url: imageUploaded.url,
        };
      }

      if (images_id_change && images_id_change.length !== 0) {
        await Promise.all(
          images_id_change.map(async (id) => {
            await deleteImage(id);
          }),
        );
        additional_images = additional_images.filter(
          (image) => !images_id_change.includes(image.id),
        );
      }

      if (files && files.additional_images_files) {
        const imagesUploaded = await uploadImagesCloud(files.additional_images_files);

        imagesUploaded.forEach((i) => {
          additional_images.push({
            id: i.public_id,
            url: i.url,
          });
        });
      }

      const data = await this.use.updateProductStandard(
        auth.id,
        product_id,
        {
          ...product,
          main_image,
          additional_images: additional_images.length === 0 ? null : additional_images,
          final_price: Number(product.final_price),
          iva: Number(product.iva),
          additional_fees: Number(product.additional_fees),
          available_quantity: Number(product.available),
          initial_price: Number(product.initial_price),
          low_stock_threshold: Number(product.low_stock_threshold),
          temporary_discount: product.temporary_discount
            ? {
                discount_amount: Number(product.temporary_discount.discount_amount),
                expiration_date: new Date(product.temporary_discount.expiration_date),
              }
            : null,
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type ? (String(query.response_type) as any) : undefined,
        },
      );

      if (data.code !== 200) {
        image_id && (await deleteImage(image_id));
        images_id_change &&
          (await Promise.all(
            images_id_change.map(async (id) => {
              await deleteImage(id);
            }),
          ));
      }

      return res.status(data.code || 200).json(data);
    } catch (error) {
      image_id && (await deleteImage(image_id));
      images_id_change &&
        (await Promise.all(
          images_id_change.map(async (id) => {
            await deleteImage(id);
          }),
        ));
      return res.status(500).json({ message: 'Error al actualizar el producto estándar', error });
    }
  };

  public deleteProductStandard = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const { product_id } = req.params;
      const lang = req.lang;
      const query = req.query;

      const data = await this.use.deleteProductStandard(auth.id, product_id, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({ message: 'Error al eliminar el producto estándar', error });
    }
  };
}

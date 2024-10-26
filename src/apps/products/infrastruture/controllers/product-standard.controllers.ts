import { Request, Response } from 'express';
import { getFileImages } from '../../../../helpers';
import { deleteImage, uploadImageCloud, uploadImagesCloud } from '../../../../libs';
import { ProductStandardUseCases } from '../../app';
import { ProductStandardImage, UpdatedMainImageProductStandard } from '../../domain';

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

  public getProductsFromMultipleInventories = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const query = req.query;
      const lang = req.lang;
      const translations = req.translations;

      let inventories_id = query.inventories_id
        ? String(query.inventories_id).split(',')
        : undefined;

      const data = await this.use.getProductsFromMultipleInventories(auth.id, inventories_id, {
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
    } catch (error: any) {
      return res.status(500).json({ message: error.message, error });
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

    try {
      const convertToNumber = (value: string) => {
        const num = parseFloat(value);
        return isNaN(num) ? 0 : num;
      };

      const main_image = req.body.main_image ? JSON.parse(req.body.main_image) : undefined;

      const main_image_body: UpdatedMainImageProductStandard | undefined = main_image
        ? {
            main_image_file: files?.main_image_file,
            main_image_id: main_image.main_image_id,
            type_action_image: main_image.type_action_image,
          }
        : undefined;

      const data = await this.use.updateProductStandard(
        auth.id,
        product_id,
        {
          ...product,
          initial_price: convertToNumber(req.body.initial_price),
          final_price: convertToNumber(req.body.final_price),
          iva: convertToNumber(req.body.iva),
          available_quantity: parseInt(req.body.available_quantity, 10) || 0,
          low_stock_threshold: parseInt(req.body.low_stock_threshold, 10) || 0,
          additional_fees: convertToNumber(req.body.additional_fees),
          temporary_discount: req.body.temporary_discount
            ? JSON.parse(req.body.temporary_discount)
            : null,
          main_image: main_image_body,
        },
        {
          translations,
          language: lang,
          select: query.select ? String(query.select).split(',') : undefined,
          response_type: query.response_type ? (String(query.response_type) as any) : undefined,
        },
      );

      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({ message: 'Error al actualizar el producto estándar', error });
    }
  };

  public decreaseQuantityProductStandards = async (req: Request, res: Response) => {
    const auth = req.auth;
    const translations = req.translations;
    const lang = req.lang;
    const query = req.query;
    const { decrease_products } = req.body;
    try {
      const data = await this.use.decreaseQuantityProductStandards(auth.id, decrease_products, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });
      return res.status(data.code || 200).json(data);
    } catch (error) {
      return res.status(500).json({ message: 'Error decrease products', error });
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

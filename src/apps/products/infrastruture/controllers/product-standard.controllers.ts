import { Request, Response } from 'express';
import { ProductStandardUseCases } from '../../app';
import fs from 'fs-extra';
import { deleteImage, uploadImage } from '../../../../libs';
import { ProductStandardImage } from '../../domain';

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
      return res.status(500).json({ message: 'Error al obtener el producto estándar', error });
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
    try {
      const auth = req.auth;
      const translations = req.translations;
      const product = req.body;
      const lang = req.lang;
      const query = req.query;
      const { files } = req;

      let main_image: ProductStandardImage | null = null;

      console.log(files);

      if (files && files.main_image) {
        const filePath =
          files.main_image instanceof Array
            ? files.main_image[0].tempFilePath
            : files.main_image.tempFilePath;
        const result = await uploadImage(filePath);
        await fs.remove(filePath);
        main_image = {
          id: result.public_id,
          url: result.secure_url,
        };
      }

      const data = await this.use.createProductStandard(
        {
          ...product,
          main_image,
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
        await deleteImage(main_image?.id!);
      }

      return res.status(data.code || 201).json(data);
    } catch (error) {
      return res.status(500).json({ message: 'Error al crear el producto estándar', error });
    }
  };

  public updateProductStandard = async (req: Request, res: Response) => {
    try {
      const auth = req.auth;
      const translations = req.translations;
      const { product_id } = req.params;
      const product = req.body;
      const lang = req.lang;
      const query = req.query;

      const data = await this.use.updateProductStandard(auth.id, product_id, product, {
        translations,
        language: lang,
        select: query.select ? String(query.select).split(',') : undefined,
        response_type: query.response_type ? (String(query.response_type) as any) : undefined,
      });

      return res.status(data.code || 200).json(data);
    } catch (error) {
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

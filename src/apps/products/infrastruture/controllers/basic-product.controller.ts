import fs from "fs-extra";
import { deleteImage, uploadImage } from "../../../../libs";
import { Req, Res } from "../../../../models";
import { BasicProductUseCase } from "../../app";
import { Picture } from "../../domain";
import { BasicProductModel } from "../models";

export class BasicProductsController {
  constructor(private use: BasicProductUseCase) {}

  public getABasicProduct = async (req: Req, res: Res) => {
    const { params, user } = req;
    const product = await this.use.getABasicProduct(
      params.product_id,
      user?.id!
    );

    if (product) {
      return res.json({
        code: 200,
        message: "",
        product,
      });
    }

    return res.json({
      code: 404,
      message: "Basic Product not found",
      product: null,
    });
  };

  public getManyBasicProductsFromAnFolder = async (req: Req, res: Res) => {
    const { params, user } = req;
    const products = await this.use.getManyBasicProductsFromAnFolder(
      params.folder_id,
      user?.id!
    );

    if (products === null) {
      return res.json({
        code: 404,
        message: "No products found",
        products: null,
      });
    }

    return res.json({
      code: 200,
      message: "Products successfully found",
      products,
    });
  };

  public getManyBasicProductsFromAnInventory = async (req: Req, res: Res) => {
    const { params, user } = req;
    const products = await this.use.getManyBasicProductsFromAnInventory(
      params.inventory_id,
      user?.id!
    );

    if (products === null) {
      return res.json({
        code: 404,
        message: "No products found",
        products,
      });
    }

    return res.json({
      code: 200,
      message: "Products successfully found",
      products,
    });
  };

  public createBasicProduct = async (req: Req, res: Res) => {
    const { body, user, files } = req;

    try {
      let picture: Picture = {
        public_id: null,
        url: null,
      };

      if (files && files.photo) {
        const filePath =
          files.photo instanceof Array
            ? files.photo[0].tempFilePath
            : files.photo.tempFilePath;
        const result = await uploadImage(filePath);
        await fs.remove(filePath);
        picture = {
          public_id: result.public_id,
          url: result.secure_url,
        };
      }

      const productCreated = await this.use.createBasicProduct({
        name: body.name,
        price: body.price,
        folder_id: body.folder_id,
        inventory_id: body.inventory_id,
        create_by: user?.id!,
        picture,
      });

      return res.json({
        code: 200,
        message: "Basic Product created successfully",
        product: productCreated,
      });
    } catch (error: any) {
      return res.json({
        status: 500,
        message: error.message,
      });
    }
  };

  public deleteManyBasicProductsFromAnFolder = async (req: Req, res: Res) => {
    const { params, user } = req;

    const data = await this.use.deleteManyBasicProductsFromAnFolder(
      params.folder_id,
      user?.id!
    );

    return res.json({
      code: 200,
      message: "Basic Products deleted successfully",
      products: data,
    });
  };

  public deleteManyBasicProductsFromAnInventory = async (
    req: Req,
    res: Res
  ) => {
    const { params, user } = req;

    const data = await this.use.deleteManyBasicProductsFromAnInventory(
      params.inventory_id,
      user?.id!
    );

    return res.json({
      code: 200,
      message: "Basic Products deleted successfully",
      products: data,
    });
  };

  public updateBasicProduct = async (req: Req, res: Res) => {
    const { body, user, files } = req;

    let picture: Picture = {
      public_id: body.picture_id,
      url: body.picture_url,
    };

    try {
      const productFound: { uuid: string } | null =
        await BasicProductModel.findOne(
          { uuid: body.product_id },
          { uuid: 1, _id: 0 }
        );

      if (productFound === null) {
        return res.json({
          code: 404,
          message: "Basic Product not found",
          product: null,
        });
      }

      if (files && files.photo) {
        await deleteImage(body.picture_id);
        const filePath =
          files.photo instanceof Array
            ? files.photo[0].tempFilePath
            : files.photo.tempFilePath;

        const result = await uploadImage(filePath);
        await fs.remove(filePath);
        picture = {
          public_id: result.public_id,
          url: result.secure_url,
        };
      }

      const productUpdated = await this.use.updateBasicProduct(
        productFound.uuid,
        user?.id!,
        {
          name: body.name,
          price: body.price,
          folder_id: body.folder_id,
          inventory_id: body.inventory_id,
          picture,
        }
      );

      return res.json({
        code: 200,
        message: "Basic Product updated successfully",
        product: productUpdated,
      });
    } catch (error: any) {
      return res.json({
        status: 500,
        message: error.message,
      });
    }
  };

  public deleteBasicProduct = async (req: Req, res: Res) => {
    const { params, user } = req;
    const productDeleted = await this.use.deleteBasicProduct(
      params.product_id,
      user?.id!
    );
    return res.status(200).json({
      code: 200,
      message: "Product deleted successfully",
      product: productDeleted,
    });
  };
}

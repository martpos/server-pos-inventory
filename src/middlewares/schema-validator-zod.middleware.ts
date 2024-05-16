import { NextFunction } from "express";
import { Req, Res } from "../models";
import { AnyZodObject, ZodError } from "zod";

export const schemaValidatorZod =
  (schema: AnyZodObject) => (req: Req, res: Res, next: NextFunction) => {
    const body = { ...req.body, price: Number(req.body.price) };
    try {
      schema.parse(body);
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorsMessage = error.issues.map(({ path, message }) => {
          return {
            message,
            path,
          };
        });
        return res.status(400).json({
          code: 400,
          errros: errorsMessage,
          basic_product: null,
        });
      }
      return res.status(400).json({ message: "Internal Server Error" });
    }
  };

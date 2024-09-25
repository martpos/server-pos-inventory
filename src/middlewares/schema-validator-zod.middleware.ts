import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodType } from 'zod';

export const schemaValidatorZod =
  (schema: ZodType<any, any, any>) => (req: Request, res: Response, next: NextFunction) => {
    const body = {
      ...req.body,
      price: Number(req.body.price),
      initial_price: Number(req.body.initial_price),
      final_price: Number(req.body.final_price),
      iva: Number(req.body.iva),
      available_quantity: Number(req.body.available_quantity),
      low_stock_threshold: Number(req.body.low_stock_threshold),
      additional_fees: Number(req.body.additional_fees),
    };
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
          errors: errorsMessage,
          basic_product: null,
        });
      }
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  };

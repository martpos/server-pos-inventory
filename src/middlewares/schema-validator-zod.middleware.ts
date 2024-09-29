import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodType } from 'zod';

export const schemaValidatorZod =
  (schema: ZodType<any, any, any>) => (req: Request, res: Response, next: NextFunction) => {
    const convertToNumber = (value: string) => {
      const num = parseFloat(value);
      return isNaN(num) ? 0 : num;
    };

    const body = {
      ...req.body,
      price: convertToNumber(req.body.price),
      initial_price: convertToNumber(req.body.initial_price),
      final_price: convertToNumber(req.body.final_price),
      iva: convertToNumber(req.body.iva),
      available_quantity: parseInt(req.body.available_quantity, 10) || 0,
      low_stock_threshold: parseInt(req.body.low_stock_threshold, 10) || 0,
      additional_fees: convertToNumber(req.body.additional_fees),
      temporary_discount: req.body.temporary_discount
        ? JSON.parse(req.body.temporary_discount)
        : null,
    };

    req.body = body;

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
          data: null,
        });
      }
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  };

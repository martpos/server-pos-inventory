import { config } from 'dotenv';
import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import '../../types';
import { Auth } from '../../types';

config();

export const VerifyJwtToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization;
    const secretKey = process.env.SECRET_KEY_TOKEN as string;

    if (secretKey === undefined) {
      throw new Error('Secret token not defined');
    }

    if (token === undefined) {
      res.status(403).json({ code: 403, message: 'Session is required', type: 'auth' });
      return;
    }

    jwt.verify(token, secretKey, { algorithms: ['HS256'] }, async (err, data) => {
      if (err) {
        return res.status(409).json({
          code: 409,
          message: err.message,
        });
      }

      if (data) {
        const jwtData = data as Auth;

        req.auth = {
          id: jwtData.id,
          email: jwtData.email,
          status: jwtData.status,
          blocked: jwtData.blocked,
          language: 'en',
        };

        next();
      }
      return;
    });
  } catch (error) {
    res.status(401).json({ code: 401, message: 'No session auth' });
  }
};

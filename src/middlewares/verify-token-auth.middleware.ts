import { config } from 'dotenv';
import { NextFunction, Request, Response } from 'express';
import { decode } from 'next-auth/jwt';

config();

export const verifyTokenAuth = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization;
  const secretKey = process.env.MART_API_SECRET_KEY as string;

  if (secretKey === undefined) throw new Error('Secret token auth not defined');

  if (token === undefined) {
    res.status(403).json({
      code: 403,
      message: 'Authentication is required for this action',
      type: 'auth',
    });
    return;
  }

  try {
    const decoded = (await decode({
      token: token,
      secret: secretKey,
    })) as typeof req.user;
    if (decoded) {
      req.user = decoded;
    }
    next();
  } catch (error) {
    res.status(401).json({ code: 401, message: 'No session auth', type: 'auth' });
  }
};

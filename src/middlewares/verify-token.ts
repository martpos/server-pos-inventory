import { decode } from "next-auth/jwt";
import { Response, NextFunction } from "express";
import * as dotenv from "dotenv";
import { Req, user } from "../models";

dotenv.config();

export const verifyToken = async (
  req: Req,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization;
  const secretKey = process.env.SECRET_KEY_TOKEN as string;

  if (secretKey === undefined) {
    throw new Error("Secret token not defined");
  }

  if (token === undefined) {
    res
      .status(403)
      .json({ code: 403, message: "Session is required", type: "auth" });
    return;
  }

  try {
    const decoded = await decode({
      token: token,
      secret: secretKey,
    });
    req.user = decoded?.user as user;
    next();
  } catch (error: any) {
    res
      .status(401)
      .json({ code: 401, message: "No session auth", type: "auth" });
  }
};

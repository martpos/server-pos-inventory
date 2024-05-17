import { config } from "dotenv";
import { NextFunction, Response } from "express";
import { decode } from "next-auth/jwt";
import { Auth, Req, user } from "../models";

config();

export const verifyTokenAuth = async (
  req: Req,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization;
  const secretKey = process.env.SECRET_KEY_TOKEN as string;

  if (secretKey === undefined) throw new Error("Secret token auth not defined");

  if (token === undefined) {
    res
      .status(403)
      .json({
        code: 403,
        message: "Authentication is required for this action",
        type: "auth",
      });
    return;
  }

  try {
    const decoded = await decode({
      token: token,
      secret: secretKey,
    });
    req.user = decoded?.user as user;

    if (decode === null) {
      req.auth = null;
      next();
      return;
    }
    req.auth = decoded?.user as Auth;
    next();
  } catch (error: any) {
    res
      .status(401)
      .json({ code: 401, message: "No session auth", type: "auth" });
  }
};
